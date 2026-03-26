<template>
    <!-- Header -->
    <Header class="header"></Header>
    <!-- Sidebar -->
    <Sidebar class="sidebar" @sizechanged="handleOnSidebarSizeChanged"/>
    <!-- Content -->
    <div class="content" :style="{ left: sidebarWidth + 'px' }">
        <RouterView />
    </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue';
import Header from './Header.vue';
import Sidebar from './Sidebar.vue';
import { RouterView } from 'vue-router';

const sidebarWidth = ref(233);

const handleOnSidebarSizeChanged = (size: number) => {
    sidebarWidth.value = size;
};

</script>

<style scoped>

.content {
    position: absolute;
    top: 48px;
    left: 233px;
    bottom: 0;
    right: 0;
    background-image: url("https://amisplatform.misacdn.net/images/imagesapps/recruit/background_default1.jpg");
}

.header {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    height: 48px;
}

.sidebar {
    position: absolute;
    top: 48px;
    left: 0;
    bottom: 0;
}
</style>