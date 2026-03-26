<template>
    <div class="content__header">
        <div class="content__header__left">Ứng viên</div>
        <div class="content__header__right">
            <Button size="large" type="secondary" content="Xóa dữ liệu ứng viên không trúng tuyển" icon="icon__delete"></Button>
            <ButtonGroup>
                <Button size="large" type="primary" content="Thêm ứng viên" icon="icon__plus" @click="showCandidateDialog({ mode: 'create', onClose: handleLoadData })"></Button>
                <Button size="large" type="primary" icon="icon__dropdown" @click="showAddEducationDialog({ eduType: 'level' })"></Button>
            </ButtonGroup>
        </div>
    </div>

    <div class="content__body">
        <div class="content__body__container">
            <div class="content__body__header">
                <template v-if="selectedIndexs.length == 0">
                    <SearchInput
                        search-icon="icon__loading__blue"
                        :value="searchKeyword"
                        :width-px="300"
                        @onchange="(value) => {
                            searchKeyword = value;
                            pageIndex = 1;
                            search();
                        }"
                        placeholder="Tìm kiếm hoặc nhờ AI trợ giúp"
                    ></SearchInput>

                    <div class="content__body__header__right">
                        <Button type="secondary" size="large" icon="icon__filter" shape="square"></Button>
                        <Button type="secondary" size="large" icon="icon__export" shape="square"></Button>
                        <Button type="secondary" size="large" icon="icon__quick__view" shape="square"></Button>
                        <Button type="secondary" size="large" icon="icon__setting" shape="square"></Button>
                    </div>
                </template>

                <div v-if="selectedIndexs.length > 0" class="content__body__header__action">
                    <div class="content__body__header__action-label"><b class="selected__count">{{ selectedIndexs.length }}</b> đang chọn</div>
                    <Button type="text" size="large" content="Bỏ chọn" color="#2a7efc"></Button>
                    <Button type="text" size="large" content="Chọn tất cả trên DS" color="#2a7efc"></Button>
                    <Button type="secondary" size="large" icon="icon__mail" content="Gửi email"></Button>
                    <Button type="secondary" size="large" icon="icon__tag" content="Quản lý thẻ"></Button>
                    <Button type="secondary" size="large" icon="icon__calendar__tick" content="Tạo công việc"></Button>
                    <Button type="secondary" size="large" icon="icon__board" content="Thêm vào chiến dịch"></Button>
                    <div style="width: 300px; position: relative;">
                        <Button type="secondary" size="large" icon="icon__horizontal__dots" shape="square"
                            @click="showMoreOption = true"></Button>
                        <Dropdown
                            drop-direction="bottom"
                            :show="showMoreOption"
                            :options="[
                                'Chuyển đến tin khác',
                                'Cập nhật hàng loạt',
                                'Tải xuống CV',
                                'Xuất khẩu',
                                'Xóa ứng viên',
                            ]"
                            @selected="opt => {
                                showMoreOption = false;
                                if (opt == 'Xóa ứng viên') {
                                    handleShowDeleteSelectedConfirm();
                                }
                            }"
                        >
                            <template #dropdownItemTemplate="{ item }">
                                {{ item }}
                            </template>
                        </Dropdown>
                    </div>
                </div>
            </div>

            <Table
                class="content__body__table"
                :select-by-checkbox="true"
                :columns="columns"
                :page-index="pageIndex"
                :page-size="pageSize"
                :items="pagedItems"
                :total-items="filteredItems.length"
                :action-col="true"
                :actions="[
                    { 
                        icon: 'icon__edit', 
                        action: item => showCandidateDialog({ mode: 'update', updateCandidate: item as Candidate }), 
                        title: 'Chỉnh sửa thông tin ứng viên' },
                ]"
                @sizechange="size => {
                    pageSize = size;
                    pageIndex = 1;
                    applyPaging();
                }"
                @pagechange="page => {
                    handlePageChange(page);
                }"
                @itemselected="items => selectedIndexs = items"
            >
            </Table>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Button from '@/components/Button.vue';
import ButtonGroup from '@/components/ButtonGroup.vue';
import SearchInput from '@/components/SearchInput.vue';
import Table, { Column } from '@/components/Table.vue';
import { formatDate, formatGender } from '@/utils/format';
import { getAllCandidates, saveCandidates } from '@/utils/data';
import type { Candidate } from '@/types/candidate';
import { showAddEducationDialog, showCandidateDialog, showConfirmDialog } from '@/components/dialogs/dialog';
import Dropdown from '@/components/Dropdown.vue';
import { showErrorToast, showSuccessToast } from '@/components/toast/toast';

const searchKeyword = ref('');
const pageSize = ref(10);
const pageIndex = ref(1);
const selectedIndexs = ref<number[]>([]);
const candidates = ref<Candidate[]>([]);
const filteredItems = ref<Candidate[]>([]);
const pagedItems = ref<Candidate[]>([]);
const showMoreOption = ref<boolean>(false);

const columns: Column[] = [
    {
        title: 'Họ và tên',
        widthPx: 220,
        propName: 'name',
        useInnerHTML: true,
        renderInnerHTML: (item: Record<string, any>): string => {
            const name = item.name ?? '';
            const avatarUrl = item.avatarUrl ?? '';
            const initials = String(name)
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map((x: string) => x[0]?.toUpperCase() ?? '')
                .join('');

            const avatar = avatarUrl
                ? `<img class="table__candidate__avatar" src="${avatarUrl}" alt="${name}" />`
                : `<div class="table__candidate__avatar table__candidate__avatar--placeholder">${initials}</div>`;

            return `<div class="cell__with__avatar">${avatar}<span class="table__candidate__fullname">${name}</span></div>`;
        },
    },
    { title: 'Số điện thoại', widthPx: 142, propName: 'phone' },
    { title: 'Nguồn ứng viên', widthPx: 151, propName: 'candidateSource' },
    { title: 'Email', widthPx: 236, propName: 'email' },
    { title: 'Quốc gia', widthPx: 140, propName: 'country' },
    { title: 'Tỉnh/Thành phố', widthPx: 194, propName: 'province.name' },
    { title: 'Phường/Xã', widthPx: 140, propName: 'ward.name' },
    {
        title: 'Ngày ứng tuyển',
        widthPx: 140,
        propName: 'applyDate',
        colAlign: 'text__center',
        useInnerHTML: true,
        renderInnerHTML: (item: Record<string, any>): string => formatDate(item.applyDate),
    },
    {
        title: 'Trình độ đào tạo',
        widthPx: 160,
        propName: 'educations',
        useInnerHTML: true,
        renderInnerHTML: (item: Record<string, any>): string => item.educations?.[0]?.level ?? '--',
    },
    { title: 'Nơi làm việc gần đây', widthPx: 180, propName: 'recentWorkLocation' },
    { title: 'Nhân sự khai thác', widthPx: 150, propName: 'empUsed' },
    { title: 'Người giới thiệu', widthPx: 150, propName: 'refPeople' },
    {
        title: 'Ngày sinh',
        widthPx: 120,
        propName: 'dob',
        colAlign: 'text__center',
        useInnerHTML: true,
        renderInnerHTML: (item: Record<string, any>): string => formatDate(item.dob),
    },
    {
        title: 'Giới tính',
        widthPx: 92,
        propName: 'gender',
        useInnerHTML: true,
        renderInnerHTML: (item: Record<string, any>): string => formatGender(Number(item.gender)),
    },
];

const normalizeSearchText = (value: unknown): string => String(value ?? '').toLowerCase();

const applyPaging = () => {
    const totalItems = filteredItems.value.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize.value));

    if (pageIndex.value < 1) pageIndex.value = 1;
    if (pageIndex.value > totalPages) pageIndex.value = totalPages;

    const start = (pageIndex.value - 1) * pageSize.value;
    pagedItems.value = filteredItems.value.slice(start, start + pageSize.value);
};

const search = () => {
    const key = searchKeyword.value.trim().toLowerCase();
    if (key) {
        filteredItems.value = candidates.value.filter(c => 
            normalizeSearchText(c.name).includes(key) ||
            normalizeSearchText(c.email).includes(key) ||
            normalizeSearchText(c.phone).includes(key));
    } else {
        filteredItems.value = candidates.value;
    }
    applyPaging();
}

const handlePageChange = (page: number) => {
    const totalPages = Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value));
    pageIndex.value = Math.min(Math.max(page, 1), totalPages);
    applyPaging();
}

const handleLoadData = () => {
    candidates.value = getAllCandidates();
    pageIndex.value = 1;
    search();
}

const handleDeleteSelectedCandidates = () => {
    const selectedItems = selectedIndexs.value
        .map(index => pagedItems.value[index])
        .filter(Boolean);

    if (!selectedItems.length) {
        showErrorToast('Vui lòng chọn ứng viên cần xóa');
        return;
    }

    const selectedSet = new Set(selectedItems);
    const nextCandidates = candidates.value.filter(item => !selectedSet.has(item));
    saveCandidates(nextCandidates);

    selectedIndexs.value = [];
    handleLoadData();
    showSuccessToast(`Đã xóa ${selectedItems.length} ứng viên`);
};

const handleShowDeleteSelectedConfirm = () => {
    const count = selectedIndexs.value.length;
    if (!count) {
        showErrorToast('Vui lòng chọn ứng viên cần xóa');
        return;
    }

    showConfirmDialog({
        title: 'Xóa ứng viên',
        message: `Bạn có chắc chắn muốn xóa ${count} ứng viên đã chọn không?`,
        confirmText: 'Xóa',
        cancelText: 'Hủy',
        onConfirm: handleDeleteSelectedCandidates,
    });
}

onMounted(() => {
    handleLoadData();
});
</script>

<style scoped>
.content__header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 16px 24px 0;
    height: 50px;
    box-sizing: border-box;
}

.content__header__left {
    display: flex;
    flex-direction: row;
    font-size: 20px;
    font-weight: 700;
    padding-top: 8px;
    padding-bottom: 4px;
    color: var(--color-text-white);
}

.content__header__right {
    display: flex;
    flex-direction: row;
    gap: 16px;
}

.content__body {
    padding: 24px;
    box-sizing: border-box;
    height: calc(100% - 50px);
}

.content__body__container {
    background-color: var(--color-bg-white);
    height: 100%;
    width: 100%;
    border-radius: 4px;
    overflow: hidden;
}

.content__body__table {
    height: calc(100% - 68px);
}

.content__body__header {
    display: flex;
    flex-direction: row;
    height: 68px;
    justify-content: space-between;
    padding: 16px;
    box-sizing: border-box;
}

.content__body__header__right {
    display: flex;
    flex-direction: row;
    gap: 8px;
}

.content__body__header__action {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 16px;
    color: #212121;
    font-size: 14px;
    white-space: nowrap;
    gap: 8px;
}

.content__body__header__action-label {
    margin-right: 4px;
}
</style>
