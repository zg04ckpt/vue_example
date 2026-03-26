import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import MainLayout from '@/views/layouts/MainLayout.vue';
import LoginView from '@/views/LoginView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue")
    },
    {
      path: '/',
      component: () => import("@/views/layouts/MainLayout.vue"),
      redirect: "/candidates",
      children: [
        {
          path: "/candidates",
          name: "candidates",
          component: () => import('@/views/CandidateView.vue')
        },
        {
          path: "/aiagent",
          name: "aiagent",
          component: () => import('@/views/HomeView.vue')
        }
      ]
    },
  ],
});

export default router;
