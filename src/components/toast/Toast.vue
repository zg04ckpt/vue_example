<template>
    <!-- Toast -->
    <div class="toast__container">
        <TransitionGroup name="toast-list" tag="div">
            <div v-for="t in toasts" :key="t.id" :class="['toast', t.type]">
                <div :class="[
                    'toast__icon', 
                    {'icon__tick__success': t.type == 'success'}, 
                    {'icon__close__circle': t.type == 'error'}]"></div>
                <div class="toast__message">{{ t.mess }}</div>
            </div>
        </TransitionGroup>
    </div>
</template>

<script setup lang="ts">
import { toasts } from './toast';
</script>

<style scoped>

.toast__container {
    position: fixed;
    bottom: 0px;
    right: 10px;
    z-index: 10001;
}

.toast {
    height: 55px;
    width: auto;
    max-width: 400px;
    overflow: hidden !important;
    border-radius: 4px !important;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 10px;
    box-shadow: 0 2px 3px 0 transparent;
    box-sizing: border-box;
    outline: 0;
    pointer-events: auto;
    min-width: 300px;
    margin-bottom: 10px;
}

.toast.success {
    background-color: #5cb85c;
}

.toast.error {
    background-color: rgb(134, 10, 10);
}

.toast .toast__icon {
    margin-right: 10px;
    flex-shrink: 0;
}

.toast__message {
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    line-height: 32px;

    white-space: nowrap; 
    overflow: hidden;      
    text-overflow: ellipsis; 
}

.toast-list-enter-active,
.toast-list-leave-active {
    transition: all 0.28s ease;
}

.toast-list-enter-from,
.toast-list-leave-to {
    opacity: 0;
    transform: translateX(24px);
}

.toast-list-move {
    transition: transform 0.28s ease;
}

</style>