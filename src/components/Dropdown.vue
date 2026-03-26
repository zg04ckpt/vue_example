<template>
    <div v-if="props.show" :class="['dropdown', props.dropDirection]" ref="rootRef">
        <div v-for="item in props.options" 
            :class="['dropdown-item', {'selected': item == props.value}]" 
            @click="() => handleSelectItem(item)"
        >
            <slot name="dropdownItemTemplate" :item="item"></slot>
        </div>

        <!-- Display empty label -->
        <div v-if="props.options.length == 0" 
            class="empty__item"
            @click="emit('selected', null)">Trống</div>
    </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';

const rootRef = ref();
const emit = defineEmits(['selected']);
const props = defineProps<{
    show: boolean,
    dropDirection: 'bottom'|'top',
    options: any[],
    value?: any
}>();

let outsideClickRegisterTimer: number | null = null;

watch(() => props.show, (isShow) => {
    document.removeEventListener('click', handleClickOutside);
    if (outsideClickRegisterTimer !== null) {
        window.clearTimeout(outsideClickRegisterTimer);
        outsideClickRegisterTimer = null;
    }

    if (isShow) {
        outsideClickRegisterTimer = window.setTimeout(() => {
            document.addEventListener('click', handleClickOutside);
            outsideClickRegisterTimer = null;
        }, 0);
    }
});

const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as Node;
    if (!rootRef.value) return;
    if (!rootRef.value.contains(target)) {
        emit('selected', null);
    }
}

const handleSelectItem = (item: any) => {
    emit('selected', item);
}

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
    if (outsideClickRegisterTimer !== null) {
        window.clearTimeout(outsideClickRegisterTimer);
        outsideClickRegisterTimer = null;
    }
});

</script>

<style scoped>

/* Dropdown */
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

.empty__item {
    text-align: center;
    font-size: 14px;
    padding: 8px;
    opacity: 0.5;
}
</style>