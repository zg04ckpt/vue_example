<template>
    <div :class="['search-input', props.class]" :style="{'width': (widthPx || 300) + 'px'}">
        <div class="search-button" @click="handleOnSearch">
            <div :class="['icon', searchIcon]"></div>
        </div>
        <input type="text" :value="value" :placeholder="placeholder" @input="e => handleOnChange((e.target as HTMLInputElement).value)">
        <div v-if="showClear" class="icon__close" @click="handleOnClear"></div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['onchange', 'onsearch']);
const props = defineProps<{
    class?: string
    searchIcon: string,
    placeholder: string,
    widthPx?: number,
    value: string
}>();

const showClear = ref<boolean>(props.value? true:false);

const handleOnChange = (value: string) => {
    if (value) showClear.value = true;
    else showClear.value = false;
    emit('onchange', value);
}

const handleOnSearch = () => {
    emit('onsearch');
}

const handleOnClear = () => {
    showClear.value = false;
    emit('onchange', '');
}

</script>

<style scoped>

.search-input {
    display: flex;
    flex-direction: row;
    border-radius: 3px;
    border: 1px solid #dddde4 !important;
    align-items: center;
    box-sizing: border-box;
}

.search-input:hover,
.search-input:focus-within {
    border: 1px solid #4097ff !important;
    box-shadow: 0 0 1px 2px rgba(228, 228, 228, 0.468);
}

.search-input .icon__close {
    transform: scale(0.8);
    margin: 8px;
    cursor: pointer;
}

.search-input .search-button {
    width: 36px;
    height: 32px;
    align-content: center;
    justify-items: center;
    margin: 1px 0px 1px;
    border-radius: 3px;
    cursor: pointer;
}

.search-input input {
    text-overflow: ellipsis;
    border-radius: 3px;
    min-height: 32px;
    padding: 4px 0;
    font-size: 14px !important;
    font-weight: 400;
    box-sizing: border-box;
    border: 0;
    outline: 0;
    flex: 1;
}

</style>