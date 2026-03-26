<template>
    <div ref="rootRef" class="form__control" :style="{ width: props.widthPx ? `${props.widthPx}px` : '100%' }"
        @click="handleShowDropdown">
        <input type="text" 
            :placeholder="placeholder" 
            :value="initItem? props.renderSelectedString(initItem):''" readonly>
        <div class="icon__arrow__down"></div>

        <div v-if="showDropdown" :class="['dropdown', props.class, props.dropDirection]">

            <!-- Dropdown item -->
            <div v-for="item in props.items" 
                :class="['dropdown-item', {'selected': item == initItem}]" 
                v-html="props.renderSelectionHtmlTemplate(item)"
                @click="() => handleSelectItem(item)">
            </div>

        </div>
    </div>
</template>

<script setup lang="ts">

import { ref } from 'vue';

const props = defineProps<{
    class?: string,
    items: any[],
    initItem?: any,
    renderSelectionHtmlTemplate: (item: any) => string,
    renderSelectedString: (item: any) => string,
    dropDirection: 'top' | 'bottom',
    widthPx?: number,
    placeholder: string
}>();

const emit = defineEmits(['change']);

const rootRef = ref<HTMLElement | null>(null);
const showDropdown = ref(false);

const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as Node;
    if (!rootRef.value) return;
    if (!rootRef.value.contains(target)) {
        handleShowDropdown();
    }
};

const handleShowDropdown = () => {
    if (showDropdown.value) {
        document.removeEventListener('click', handleClickOutside);
        showDropdown.value = false;
    } else {
        document.addEventListener('click', handleClickOutside);
        showDropdown.value = true;
    }
}

const handleSelectItem = (item: any) => {
    emit('change', item);
}

</script>

<style scoped>
.form__control {
    height: 34px !important;
    border: 1px solid #dddde4;
    border-radius: 3px;
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    background-color: white;
    cursor: pointer;
}

.form__control input {
    padding: 2px 0 2px 16px;
    text-align: left;
    box-sizing: border-box;
    outline: none;
    line-height: 32px !important;
    font-size: 14px !important;
    color: black;
    border: none;
    background-color: transparent;
    width: 100%;
    height: 100%;
    cursor: pointer;
}

.form__control:hover:not(:has(.dropdown)) {
    border-color: #2680eb;
    color: #2680eb;
    background-color: #e2efff;
}

.icon__arrow__down {
    margin: 0 8px;
}

.dropdown {
    position: absolute;
    background-color: white;
    z-index: 200;
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    overflow-y: auto;
    max-height: 300px;
    box-sizing: border-box;
    left: 0;
    right: 0;
}

.dropdown.bottom {
    top: 100%;
    margin-top: 4px;
}

.dropdown.top {
    bottom: 100%;
    margin-bottom: 4px;
}

.dropdown:hover {
    color: black;
}


.dropdown-item {
    cursor: pointer;
    padding: 8px 16px;
    align-content: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    text-align: start;
    display: flex;
    flex-direction: row;
    align-items: center;
}

.dropdown-item.selected {
    background-color: #3679f6;
    color: white;
}

.dropdown-item:hover:not(.selected) {
    background-color: #e1eeff;
    color: #3679f6 !important;
}

.dropdown-user-item-avatar img {
    width: 24px;
    height: 24px;
    min-width: 24px;
    min-height: 24px;
    border-radius: 50%;
    box-sizing: border-box;
}

.dropdown-user-item-content {
    margin-left: 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
}

.dropdown-user-item-name {
    font-weight: 500;
    font-size: 14px;
    line-height: 1.35715;
}

.dropdown-user-item-email {
    font-weight: 400;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
}
</style>