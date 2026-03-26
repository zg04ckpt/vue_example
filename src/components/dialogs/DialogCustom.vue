<template>
    <!-- Dialog -->
    <div class="dialog__wrapper show" @dragover.prevent @drop.prevent="handleDrop">
        <div class="dialog__overlay" @click.self="closeDialog">
            <div class="dialog" :style="{width: `${widthPx ?? 560}px`}">
                <!-- Dialog header -->
                <div class="dialog__header">
                    <div class="dialog__header__left">{{ props.title }}</div>
                    <div class="icon__close" @click="closeDialog"></div>
                </div>
                <!-- Dialog content -->
                <div class="dialog__content__wrapper">
                    <slot></slot>
                </div>
                <!-- Dialog footer -->
                <div class="dialog__footer">
                    <Button v-for="a in props.actions" 
                        :type="a.type" size="large" 
                        :content="a.label" :width-px="70"
                        @click="a.action"></Button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import Button, { ButtonType } from '../Button.vue';

const emit = defineEmits(['close', 'drop']);

const props = defineProps<{
    title: string,
    actions: {
        label: string,
        action: () => void,
        type: ButtonType
    }[],
    widthPx?: number,
}>();

const closeDialog = () => {
    emit('close');
};

const handleDrop = (e: DragEvent) => {
    emit('drop', e);
};

</script>

<style scoped>

.dialog__wrapper {
    position: fixed;
    z-index: 1501;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
    display: none;
}

.dialog__wrapper.show {
    display: block;
}

.dialog__overlay {
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.45);
    position: relative;
}

.dialog {
    position: absolute;
    top: 15px;
    left: 50%;
    transform: translate(-50%, 0%);
    /* width: 560px; */
    max-height: 95%;
    background-color: white;
    box-sizing: border-box;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.icon__close {
    cursor: pointer;
}

.icon__close:hover {
    opacity: 0.8;
}

.dialog__header {
    margin: 24px 16px 0 24px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}

.dialog__header__left {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.35715;
    text-align: left;
}

.dialog__content__wrapper {
    overflow-x: scroll;
    overflow-y: scroll;
    width: 100%;
    max-height: 100%;
    box-sizing: border-box;
}

.dialog__footer {
    height: 56px;
    box-sizing: border-box;
    display: flex;
    justify-content: flex-end;
    padding: 9px 24px;
    border-top: 1px solid var(--color-border-form-control);
    background-color: var(--color-bg-table-footer);
    gap: 8px;
}

</style>