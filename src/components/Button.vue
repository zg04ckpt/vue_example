<template>
    <div :class="['button', type, size, shape, props.class]"
        :style="{'width': widthPx? widthPx + 'px': 'auto'}"
        @click="emit('click')"
    >
        <div v-if="icon" :class="['icon', icon]" :style="{backgroundColor: props.color ?? (props.type == 'primary'? 'white':'black')}"></div>
        <div v-if="content" 
            :class="['content']" 
            :style="{'color': props.color ?? (props.type == 'primary'? 'white':'black')}">{{ content }}</div>
    </div>
</template>

<script setup lang="ts">

export type ButtonType = 'primary'|'secondary'|'danger'|'text';

const emit = defineEmits(['click']);

const props = defineProps<{
    class?: string
    icon?: string,
    content?: string,
    shape?: 'auto'|'square'
    type: ButtonType,
    size: 'large'|'small',
    color?: string,
    widthPx?: number
}>();

</script>

<style scoped>

.button {
    display: flex;
    flex-direction: row;
    align-items: center;
    box-sizing: border-box;
    gap: 8px;
    cursor: pointer;
}

.button.primary {
    background-color: #2680eb;
    color: white;
}

.button.primary .icon {
    background-color: white;
}

.button.primary:hover {
    background-color: #4097ff;
}

.button.secondary {
    background-color: white;
    color: black;
    border: 1px solid #e0e0e0;
}

.button.secondary .icon {
    background-color: #7a8188;
}

.button.secondary:hover {
    border-color: #2680eb;
    color: #2680eb;
    background-color: #e2efff;
}

.button.secondary:hover .icon {
    background-color: #2680eb;
}

.button.text {
    border: 0;
    background-color: transparent;
}

.button.text:hover {
    opacity: 0.8;
}
 
.button.large {
    font-weight: 500;
    font-size: 14px !important;
    height: 36px !important;
    padding: 8px 12px;
    border-radius: 4px;
}

.button.square {
    aspect-ratio: 1 / 1;
    padding: 0 !important;
    align-items: center;
    justify-content: center;
}

.button .content {
    text-align: center;
    flex: 1;
}

</style>