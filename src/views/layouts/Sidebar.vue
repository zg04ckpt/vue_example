<template>
    <!-- Sidebar -->
    <div class="sidebar" :class="{'colapsed': isCollapsed}">
        <!--Action menu -->
        <div class="sidebar__menu">
            <RouterLink 
                :to="item.path" 
                class="sidebar__menu__item" 
                active-class="active" 
                :title="item.title"
                v-for="item of navItems">
                <div class="sidebar__menu__item__icon" :class="item.icon"></div>
                <div class="sidebar__menu__item__title">{{ item.title }}</div>
                <div v-if="item.newBadge" class="sidebar__menu__item__badge"></div>
            </RouterLink>
        </div>
        <!-- Toggle button -->
        <div class="sidebar__toggle" @click="handleCollapseSidebar" :title="isCollapsed? 'Mở rộng':'Thu gọn'">
            <div class="icon__toggle"></div>
            <div class="sidebar__toggle__title">Thu gọn</div>
        </div>
    </div>
</template>

<script setup lang="ts">

import { nextTick, onMounted, ref } from 'vue';

const isCollapsed = ref(false);
const emit = defineEmits(['sizechanged']);
const navItems = ref([
    { title: "AI Agent", icon: "icon__ai-agent", path: "/aiagent", newBadge: true, active: false },
    { title: "Tin tuyển dụng", icon: "icon__recruit", path: "/recuit-news", newBadge: false, active: false  },
    { title: "Ứng viên", icon: "icon__candidate", path: "/candidates", newBadge: false, active: false  },
    { title: "Lịch", icon: "icon__calendar", path: "/calendar", newBadge: false, active: false  },
    { title: "Kho tiềm năng", icon: "icon__talent-pools", path: "/talent-pools", newBadge: false, active: false  },
    { title: "Chiến dịch tuyển dụng", icon: "icon__campaign", path: "/recuit-campain", newBadge: false, active: false  },
    { title: "Công việc", icon: "icon__task", path: "/works", newBadge: false, active: false  },
    { title: "aiMarketing", icon: "icon__mail", path: "/ai-marketing", newBadge: false, active: false  },
    { title: "Trao đổi với ứng viên", icon: "icon__chatbox", path: "/contact", newBadge: false, active: false  },
]);

const handleCollapseSidebar = async () => {
    isCollapsed.value = !isCollapsed.value;
    saveStatus();
    await nextTick();
    emitSizeChange();
}

const emitSizeChange = () => {
    emit('sizechanged', document.querySelector(".sidebar").getBoundingClientRect().width);
}

const getSavedStatus = async () => {
    const data = localStorage.getItem('sidebar_collapsed');
    if (data) {
        isCollapsed.value = JSON.parse(data);
        await nextTick();
    }
}

const saveStatus = () => {
    localStorage.setItem('sidebar_collapsed', JSON.stringify(isCollapsed.value));
}

onMounted(async () => {
    await getSavedStatus();
    emitSizeChange();
});

</script>

<style scoped>

/* Sidebar */
.sidebar {
    position: absolute;
    background-image: url("https://amisplatform.misacdn.net/apps/recruit2/event-sidebar.b836f9e63b28d1c0.png");
    background-position: bottom;
    background-repeat: no-repeat;
    background-size: cover;
    width: 233px;
    top: 48px;
    left: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
}

.sidebar.colapsed {
    width: auto;
    .sidebar__menu__item__title {
        display: none;
    }
    /* .sidebar__menu__item__badge {
        display: none;
    } */
    .sidebar__toggle__title {
        display: none;
    }
    .icon__toggle {
        transform: scaleX(-1);
    }
}

.sidebar.colapsed .sidebar__menu__item__badge {
    content: "";
    position: absolute;
    width: 4px;
    height: 4px;
    background-color: red;
    border-radius: 50%;
    top: 0;
    right: 0;
    margin: 10px;
}

.sidebar::before {
    content: "";
    position: absolute;
    inset: 0; 
    background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0.8),
        rgba(0, 0, 0, 0.4),
        rgba(0, 0, 0, 0.3),
        rgba(0, 0, 0, 0.2)
    );
    z-index: 0;
}

.sidebar__menu {
    flex: 1;
    z-index: 1;
    display: flex;
    flex-direction: column;
    color: var(--color-sidebar-text);
    padding: 32px 12px 0;
}

.sidebar__menu__item {
    background: transparent;
    border-radius: 4px;
    padding: 8px 12px;
    margin-bottom: 12px;
    display: flex;
    flex-direction: row;
    align-content: center;
    position: relative;
    text-decoration: none; 
}

.sidebar__menu__item:hover {
    background-color: var(--color-hover-sidebar);
    cursor: pointer;
}

.sidebar__menu__item.active {
    background-color: var(--color-sidebar-active);
}

.sidebar__menu__item.active .sidebar__menu__item__title {
    color: white !important;
}

.sidebar__menu__item.active .sidebar__menu__item__icon {
    background-color: var(--color-text-white);
}

.sidebar__menu__item__title {
    font-weight: 500;
    font-size: 14px;
    align-content: center;
    margin-left: 12px;
    color: #c5ccd5;
}

.sidebar:not(.colapsed) .sidebar__menu__item__badge::after {
    content: "New";
    display: flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    gap: 4px;
    border-radius: 9999px;
    background-color: var(--color-badge-error);
    color: var(--color-text-white);
    position: absolute;
    top: 8px;
    right: 12px;
    overflow: hidden;
    font-size: 13px;
}

.sidebar__toggle {
    margin: 0 12px 16px 12px;
    border: 0.8px solid var(--color-text-white);
    color: var(--color-text-white);
    border-radius: 4px;
    z-index: 1;
    padding: 8px;
    height: 40px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
}

.sidebar__toggle:hover {
    cursor: pointer;
}

.sidebar__toggle__title {
    font-weight: 500;
    margin-left: 12px;
    font-size: 14px;
}

</style>