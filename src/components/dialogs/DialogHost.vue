<template>
    <Teleport to="body">
        <component
            v-for="dialog in dialogStack"
            :is="dialog.component"
            :key="dialog.id"
            v-bind="dialog.props"
        />
    </Teleport>
</template>

<script setup lang="ts">
import { dialogStack } from './dialog';
</script>
