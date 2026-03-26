<template>
    <div :class="['container', props.class]">
        <!-- Table -->
        <div class="table__wrapper">
            <table>
                <thead>
                    <tr>
                        <!-- Check column -->
                        <th v-if="props.selectByCheckbox" 
                            class="col__checkbox col__stickey__left" 
                            style="min-width: 50px">
                            <input type="checkbox" 
                                @change="e => handleSelectRows(selected.map((_, i) => i), (e.target as HTMLInputElement).checked)">
                        </th>

                        <!-- Other columns -->
                        <th v-for="c in props.columns" 
                            :title="c.title"
                            :class="{
                                'col__stickey__left': c.stickyLeft,
                                'col__stickey__right': c.stickyRight,
                                [c.colAlign]: c.colAlign,
                                'text__left': !c.colAlign
                            }"
                            :style="{minWidth: c.widthPx? c.widthPx + 'px': 'auto'}">

                            {{ c.title }}

                        </th>
                    </tr>
                </thead>
                <tbody>

                    <tr v-for="(item, rowIndex) in props.items" 
                        :key="rowIndex"
                        :class="{'selected': selected[rowIndex]}">
                        
                        <!-- Add select column as need -->
                        <td v-if="props.selectByCheckbox" class="col__checkbox col__stickey__left">
                            <input type="checkbox" 
                                :checked="selected[rowIndex]" 
                                @change="() => handleSelectRows([rowIndex], !selected[rowIndex])">
                        </td>

                        <!-- Add data columns -->
                        <td v-for="(c) in props.columns"
                            :class="{
                                'col__stickey__left': c.stickyLeft,
                                'col__stickey__right': c.stickyRight,
                                [c.colAlign]: c.colAlign,
                                'text__left': !c.colAlign
                            }"
                            :style="{ minWidth: c.widthPx ? c.widthPx + 'px' : 'auto' }"
                        >
                            <!-- Render HTML -->
                            <template v-if="c.useInnerHTML">
                                <div v-html="c.renderInnerHTML(item)"></div>
                            </template>

                            <!-- Render text -->
                            <template v-else>{{ getValueByPath(item, c.propName) ?? '--' }}</template>
                        </td>

                        <!-- Add action column -->
                        <td v-if="props.actions?.length > 0" class="col__stickey__right">
                            <div class="action">
                                <div v-for="a in props.actions" 
                                    :class="[a.icon, 'action__item']" 
                                    :title="a.title"
                                    @click="() => a.action(item)"></div>
                            </div>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>

        <!-- Paging -->
        <div class="content__body__footer">
            <div class="content__body__footer__left">Tổng: <b id="totalItems">{{ props.totalItems }}</b> bản ghi</div>
            <div class="content__body__footer__right">
                <div>Số bản ghi/trang</div>

                <Select 
                    :items="props.pageSizeOptions?.length ? props.pageSizeOptions : [10, 25, 50]" 
                    :render-selection-html-template="p => p + ''"
                    :render-selected-string="p => p + ''"
                    :width-px="160"
                    drop-direction="top"
                    placeholder="Chọn kích thước"
                    @change="size => emit('sizechange', size)"
                    :init-item="props.pageSize">

                </Select>
                
                <div id="visibleRange">{{ pageRange.start }} - {{ pageRange.end }} bản ghi</div>
                <div :class="['change__page__btn icon__arrow__prev', {'disabled': pageRange.start == 1}]"
                    @click="emit('pagechange', props.pageIndex - 1)"></div>
                <div :class="['change__page__btn icon__arrow__next', {'disabled': pageRange.end >= props.totalItems}]"
                    @click="emit('pagechange', props.pageIndex + 1)"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Select from './Select.vue';

export interface Column {
    title: string,
    stickyLeft?: boolean,
    stickyRight?: boolean,
    widthPx?: number,
    colAlign?: 'text__left'|'text__center'|'text__right',
    useInnerHTML?: boolean,
    renderInnerHTML?: (item: Record<string, any>) => string,
    propName: string
}

const props = defineProps<{
    class?: string,
    columns: Column[],
    items: any[],
    totalItems: number,
    pageSize: number,
    pageIndex: number,
    selectByCheckbox?: boolean,
    actions?: {
        icon: string,
        action: (item: Record<string,any>) => void,
        title: string
    }[],
    pageSizeOptions?: number[]
}>();

const emit = defineEmits([
    'pagechange', 
    'sizechange',
    'itemselected'
]);

// const getValueByPath = (obj: Record<string, any>, path: string) => {
//     if (!path) return undefined;
//     return path.split('.').reduce((acc: any, key: string) => acc?.[key], obj);
// };


const getValueByPath = (obj: Record<string, any>, path: string) => {
    if (!path) return undefined;

    const keys = path.split('.');
    let current = obj;

    for (const key of keys) {
        if (current == null) return undefined;
        current = current[key];
    }

    return current; // Object.prop1.prop2.prop3...
};

const selected = ref(props.items.map(() => false));

// Handle for range of page
const calcPageRange = () => {
    if (props.totalItems === 0) {
        return { start: 0, end: 0 };
    }

    return {
        start: (props.pageIndex - 1) * props.pageSize + 1,
        end: Math.min((props.pageIndex - 1) * props.pageSize + props.pageSize, props.totalItems)
    };
}
const pageRange = ref<{start: number, end: number}>(calcPageRange());
watch(() => [ props.pageIndex, props.pageSize, props.totalItems ], () => {
    pageRange.value = calcPageRange();
});

watch(() => props.items, () => {
    selected.value = props.items.map(() => false);
    emit('itemselected', []);
}, { deep: true });

const handleSelectRows = (indexs: number[], isSelected: boolean) => {
    indexs.forEach(i => {
        selected.value[i] = isSelected;
    });

    const selectedIndexs: number[] = [];
    selected.value.forEach((e, index) => {
        if (e) selectedIndexs.push(index);
    });
    emit('itemselected', selectedIndexs);
}
 
</script>

<style scoped>
.change__page__btn {
    cursor: pointer;
}

.change__page__btn.disabled {
    pointer-events: none;
    opacity: 0.5;
}

.container {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}

.table__wrapper {
    overflow-x: scroll;
    overflow-y: scroll;
    width: 100%;
    flex: 1;
    height: calc(100% - 128px);
}

table {
    border-collapse: collapse;
    font-size: 14px;
}

table .text__left {
    text-align: left;
}

table .text__right {
    text-align: right;
}

table .text__center {
    text-align: center;
}

table .action {
    display: flex;
    visibility: hidden;
    flex-direction: row;
    gap: 8px;
}

table .action .action__item {
    cursor: pointer;
}

:deep(.table__candidate__avatar) {
    width: 24px;
    height: 24px;
    min-width: 24px;
    min-height: 24px;
    border-radius: 50%;
    object-fit: cover;
}

:deep(.cell__with__avatar) {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
}

:deep(.table__candidate__avatar--placeholder) {
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
}

:deep(.table__candidate__fullname) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

table th {
    color: var(--color-text-secondary);
    background-color: var(--color-bg-table-header);
    font-weight: 700;
    border-top: 0.8px solid var(--color-border-table);
    border-right: 0.8px solid var(--color-border-table-opacity);
}

table th:hover {
    cursor: pointer;
    border-right: 0.8px solid var(--color-border-table);
}

table tbody tr:hover {
    cursor: pointer;
    background-color: var(--color-hover-light);
}

table tbody tr.selected {
    background-color: var(--color-hover-light);
}

table tbody tr:hover .action {
    visibility: visible !important;
}

tr .col__checkbox {
    text-align: center !important;
}

tr .col__checkbox input {
    border-radius: 1.5px;
    border-color: var(--color-icon-secondary);
    width: 15px !important;
    height: 15px !important;
}

table tr {
    border-bottom: 0.8px solid var(--color-border-table);
}

/* Table footer */
.content__body__footer {
    height: 60px;
    padding: 12px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 14px !important;
    color: #1e2633;
    background-color: var(--color-bg-table-header);
}

.content__body__footer__left {
    flex: 1;
}

.content__body__footer__right {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
}

.content__body__footer__right .icon__arrow__prev {
    margin-left: 16px;
}

.content__body__footer__right .icon__arrow__next {
    margin-right: 8px;
}

.col__stickey__left {
    position: sticky;
    left: 0;
    background: white;
    z-index: 2;
}

.col__stickey__right {
    position: sticky;
    right: 0;
    background: white;
    z-index: 2;
}

table .icon__edit:hover {
    opacity: 0.8;
}

</style>