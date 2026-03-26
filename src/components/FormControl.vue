<template>
    <div class="form__control__wrapper" ref="rootRef">
        <div v-if="label" :class="['form__label', {'required': props.required}]">{{ props.label }}</div>
        <div :class="['form__control', {'invalid': errorMessage}, props.type, {'disabled': disabled}, {'form__control__textarea': props.type == 'text' && !!props.textConfig?.maxLine}]">

            <!-- Custom: before -->
            <slot name="before"></slot>

            <!-- Default input -->
            <input
                v-if="!props.textConfig?.multiline"
                type="text"
                ref="inputRef"
                :value="renderInputValue()" 
                :placeholder="props.placeholder"
                :readonly="props.type != 'text'"
                @input="textManager.handleInputValueChange">
            
            <!-- For mutiline -->
            <textarea
                v-else-if="props.textConfig?.multiline"
                ref="inputRef"
                :placeholder="props.placeholder"
                :rows="props.textConfig.maxLine"
                :value="renderInputValue()"
                @input="textManager.handleInputValueChange"
            ></textarea>

            <!-- Select date button -->
            <div v-if="props.type == 'date'"
                :class="['select__date__button']" @click="selectDateRef.showPicker()">
                <div class="icon__calendar"></div>
                <input type="date" ref="selectDateRef" style="opacity:0; position:absolute; right: 8px; top: 4px"
                    @change="dateManager.handleDateInputChange">
            </div>

            <!-- Custom: after -->
            <slot name="after"></slot>

            <!-- Open dropdown button -->
            <template v-if="props.type == 'select'">
                <div class="icon__arrow__down" @click="selectManager.handleShowDropdown"></div>
                <Dropdown
                    drop-direction="bottom"
                    v-bind="$props"
                    :show="showDropdown"
                    :options="props.selectConfig.options"
                    :value="value"
                    @selected="selectManager.handleSelectItem"
                >
                    <template #dropdownItemTemplate="slotProps">
                        <slot name="dropdownItemTemplate" v-bind="slotProps"></slot>
                    </template>

                </Dropdown>
            </template>            

        </div>
        <div v-if="errorMessage" class="error__message">{{ errorMessage }}</div>
    </div>
</template>

<script setup lang="ts">
import { formatDate } from '@/utils/format';
import { ref } from 'vue';
import Dropdown from './Dropdown.vue';

const emit = defineEmits(['change']);
const props = defineProps<{
    value?: any;
    label?: string;
    required?: boolean;
    placeholder: string;
    validate?: (value: any) => string | null,
    type: 'text'|'date'|'select';
    disabled?: boolean;
    textConfig?: {
        selectTextProp?: (value: any) => string,
        multiline?: boolean
        maxLine?: number
    },
    dateConfig?: {
        selectDateProp?: (value: any) => Date,
    },
    selectConfig?: {
        options?: any[],
        dropDirection?: 'top' | 'bottom',
        selectTextProp: (item: any) => string
    }
}>();
const rootRef = ref<HTMLDivElement>();
const inputRef = ref<HTMLInputElement | HTMLTextAreaElement>();
const selectDateRef = ref<HTMLInputElement>();
const errorMessage = ref<string|null>(null);
const showDropdown = ref<boolean>(false);

const textManager = {
    handleInputValueChange: () => {
        const value = inputRef.value.value;
        emit('change', value);
        errorMessage.value = props.validate?.(value);
    }
}

const dateManager = {
    renderDateInput: (date: Date) => {
        if (date) return formatDate(new Date(date));
        return '';
    },
    handleDateInputChange: () => {
        const date = new Date(selectDateRef.value.value);
        emit('change', date);
        errorMessage.value = props.validate?.(date);
    }   
}

const selectManager = {
    handleShowDropdown: () => {
        showDropdown.value = true;
    },
    handleSelectItem: (item: any) => {
        if (!item) {
            showDropdown.value = false;
            return;
        }
        emit('change', item);
        errorMessage.value = props.validate?.(item);
        showDropdown.value = false;
    }
}

const validate = () => {
    errorMessage.value = props.validate?.(props.value);
    if (errorMessage.value) return false;
    return true;
}

const renderInputValue = () => {
    if (props.type == 'text') {
        return props.textConfig.selectTextProp?.(props.value);
    }

    if (props.type == 'date') {
        return dateManager.renderDateInput(props.dateConfig.selectDateProp?.(props.value));
    }

    if (props.type == 'select') {
        return props.selectConfig.selectTextProp?.(props.value);
    }
}

export type FormControlExposed = {
    validate: () => boolean,
    focus: () => void
}

defineExpose<FormControlExposed>({
    validate: validate,
    focus: () => {
        inputRef.value?.focus();
    }
});

</script>

<style scoped>

.form__control__wrapper {
    position: relative;
}

.form__control {
    height: 34px !important;
    border: 1px solid #dddde4;
    border-radius: 3px;
    box-sizing: border-box;
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    align-items: center;
}

.form__control.disabled {
    pointer-events: none;
    background-color: #f4f4f4;
}

.form__control.date {
    display: flex;
    align-items: center;
    box-sizing: border-box;
}

.form__label {
    font-size: 14px;
    color: #1e2633;
    height: 25px !important;
    line-height: 25px !important;
    font-weight: 500;
}

.form__label.required::after {
    content: "*";
    margin-left: 8px;
    color: red;
}

.form__control input, .form__control textarea {
    padding: 2px 16px;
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
}

.form__control textarea {
    padding: 8px 16px;
    resize: none;
    line-height: 1.5 !important;
}

.form__control__textarea {
    height: auto !important;
}


.form__control input::placeholder {
    color: var(--color-text-opacity);
}

.form__control:not(.invalid):hover {
    border: 1px solid #2680eb;
}

.form__control:not(.invalid):focus-within {
    border: 1px solid #2680eb;
}

.form__control.invalid {
    border: 1px solid red;
}

.error__message {
    left: 0;
    right: 0;
    top: 100%;
    margin-top: 4px;
    color: red;
    font-size: 12px;
}

.icon__calendar {
    background-color: black;
}

.select__date__button {
    padding: 0 8px;
    border-left: 1px solid #dddde4;
    height: 100%;
    align-content: center;
    justify-items: center;
    box-sizing: border-box;
    cursor: pointer;
}

.select__date__button:hover {
    background-color: #f5f5f5;
}

.icon__arrow__down {
    margin: 0 8px;
    cursor: pointer;
}

.icon__arrow__down:hover {
    opacity: 0.8;
}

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


</style>