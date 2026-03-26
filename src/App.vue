<script setup>
import { onMounted } from 'vue';
import { RouterView } from 'vue-router'
import { initMockData } from './utils/data';
import Toast from './components/toast/Toast.vue';
import DialogHost from './components/dialogs/DialogHost.vue';

onMounted(() => {
    initMockData();
})

</script>

<template>
    <RouterView/>
    <Toast/>
    <DialogHost/>
</template>
