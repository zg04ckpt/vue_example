<template>
    <div :class="['button-group', props.class]">
        <slot/>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    class?: string
}>();

</script>


<style scoped>

.button-group {
    display: flex;
    flex-direction: row;
    box-sizing: border-box;
}

/* bỏ border */
.button-group > *:not(:last-child):not(:first-child) {
    border-radius: 0;
}

.button-group > *:first-child {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
}

.button-group > *:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
}

/* Thêm phân cách */
.button-group > *:not(:last-child) {
    border-right: 0.8px solid rgba(0, 0, 0, 0.176);
}

</style>