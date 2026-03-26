import { ref } from 'vue';

export const DEFAULT_TOAST_DURATION = 3000;

export type ToastType = 'success' | 'error';

export type ToastItem = {
    id: number;
    mess: string;
    type: ToastType;
    duration?: number;
};

export const toasts = ref<ToastItem[]>([]);

let nextToastId = 1;

const removeToast = (id: number) => {
    toasts.value = toasts.value.filter((item) => item.id !== id);
};

const scheduleRemove = (toast: ToastItem) => {
    const duration = toast.duration ?? DEFAULT_TOAST_DURATION;
    window.setTimeout(() => removeToast(toast.id), duration);
};

export const showToast = (mess: string, type: ToastType = 'success', duration?: number) => {
    const newToast: ToastItem = {
        id: nextToastId++,
        mess,
        type,
        duration,
    };

    toasts.value.unshift(newToast);
    scheduleRemove(newToast);
    return newToast.id;
};

export const showSuccessToast = (mess: string, duration?: number) => showToast(mess, 'success', duration);

export const showErrorToast = (mess: string, duration?: number) => showToast(mess, 'error', duration);
