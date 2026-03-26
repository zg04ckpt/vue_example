<template>
    <div class="form__control__group">
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>

.form__control__group {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    gap: 12px;
    align-items: start;
}

</style>