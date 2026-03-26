<template>
    <DialogCustom
        :title="props.title ?? 'Xác nhận'"
        :width-px="460"
        :actions="[
            { type: 'secondary', label: props.cancelText ?? 'Hủy', action: handleClose },
            { type: 'danger', label: props.confirmText ?? 'Xác nhận', action: handleConfirm },
        ]"
        @close="handleClose"
    >
        <div class="dialog__confirm__content">
            {{ props.message }}
        </div>
    </DialogCustom>
</template>

<script setup lang="ts">
import DialogCustom from './DialogCustom.vue';

export interface DialogConfirmShowProps {
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => void;
}

const props = defineProps<DialogConfirmShowProps>();

const emit = defineEmits(['close']);

const handleClose = () => {
    emit('close');
};

const handleConfirm = () => {
    props.onConfirm?.();
    emit('close');
};
</script>

<style scoped>
.dialog__confirm__content {
    padding: 24px;
    font-size: 14px;
    line-height: 1.5;
    color: #1e2633;
}
</style>
