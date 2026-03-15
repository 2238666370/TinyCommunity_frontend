import { createRouter, createWebHistory } from 'vue-router'

// 1. 导入页面组件
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import Contact from '@/views/Contact.vue'
import Login from "@/views/Login.vue";
import UserRegister from "@/views/UserRegister.vue";

// 2. 定义路由规则
const routes = [
    {
        path: '/',           // 访问路径
        name: 'Home',        // 路由名称
        component: Home      // 对应的组件
    },
    {
        path:'/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: UserRegister

    },
    {
        path: '/about',
        name: 'About',
        component: About
    },
    {
        path: '/contact',
        name: 'Contact',
        component: Contact
    },
    {
        path: '/user/:id',   // 动态路由
        name: 'User',
        component: () => import('@/views/User.vue')  // 懒加载
    },
    {
        path: '/:pathMatch(.*)*',  // 404页面
        name: 'NotFound',
        component: () => import('@/views/NotFound.vue')
    }
]

// 3. 创建路由实例
const router = createRouter({
    // 使用HTML5 history模式
    history: createWebHistory(),
    routes
})

// 4. 导出路由
export default router