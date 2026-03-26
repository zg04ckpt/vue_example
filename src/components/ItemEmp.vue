<template>
    <div class="dropdown-user-item" :title="`${data.email} - ${data.company}`">
        <div class="avatar">
            <img :src="getAvatarUrl(data.userId)" alt="">
        </div>
        <div class="content">
            <div class="name">{{ data.name }}</div>
            <div class="email">{{ data.email }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    data: any
}>();

const getAvatarUrl = (userId: any) => {
    return `https://amisplatform.misacdn.net/APIS/PlatformAPI/api/Avatar/77b8feac-dfe5-4b47-b1ff-ac9a2eaced5a/LT0YJBOP.jpg?avatarID=${userId}&width=64&height=64&v=4d889c5d-b98a-416c-91aa-b8ceaa85b12c`;
}

</script>

<style scoped>

.dropdown-user-item {
    height: 50px;
    cursor: pointer;
    display: flex;
    flex-direction: row;
    align-items: center;
    box-sizing: border-box;
}

.dropdown-user-item:hover {
    background-color: #e1eeff;
    color: #3679f6 !important;
}

.avatar img {
    width: 24px;
    height: 24px;
    min-width: 24px;
    min-height: 24px;
    border-radius: 50%;
    box-sizing: border-box;
}

.content {
    margin-left: 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
}

.name {
    font-weight: 500;
    font-size: 14px;
    line-height: 1.35715;
}

.email {
    font-weight: 400;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
}

</style>