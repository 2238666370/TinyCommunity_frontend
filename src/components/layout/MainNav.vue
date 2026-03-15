<template>
  <nav class="main-nav">
    <div class="nav-container">
      <div class="nav-logo" @click="goHome">
        <el-icon class="logo-icon"><Cpu /></el-icon>
        <span class="logo-text">编程社区</span>
      </div>

      <div class="nav-menu">
        <router-link to="/" :class="{ active: $route.path === '/' }">
          <el-icon><HomeFilled /></el-icon>
          首页
        </router-link>
        <router-link to="/java" :class="{ active: $route.path === '/java' }">
          <el-icon><DataLine /></el-icon>
          Java
        </router-link>
        <router-link to="/mysql" :class="{ active: $route.path === '/mysql' }">
          <el-icon><DataAnalysis /></el-icon>
          MySQL
        </router-link>
        <router-link to="/redis" :class="{ active: $route.path === '/redis' }">
          <el-icon><Coin /></el-icon>
          Redis
        </router-link>
        <router-link to="/network" :class="{ active: $route.path === '/network' }">
          <el-icon><Connection /></el-icon>
          计算机网络
        </router-link>
        <router-link to="/os" :class="{ active: $route.path === '/os' }">
          <el-icon><Setting /></el-icon>
          操作系统
        </router-link>
      </div>

      <div class="nav-user">
        <!-- 未登录状态 -->
        <el-button v-if="!isLogin" type="primary" @click="handleLogin">
          登录
        </el-button>

        <!-- 已登录状态 -->
        <el-dropdown v-else @command="handleUserCommand">
          <div class="user-info">
            <el-avatar :size="32" :src="userInfo.avatar" />
            <span class="user-name">{{ userInfo.nickname }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item command="messages">我的消息</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  HomeFilled,
  Cpu,
  DataLine,
  DataAnalysis,
  Coin,
  Connection,
  Setting,
  ArrowDown
} from '@element-plus/icons-vue'

const router = useRouter()

// 模拟用户状态 - 实际应从store中获取
const isLogin = ref(false) // 修改为true可看到登录后状态
const userInfo = ref({
  nickname: '开发者',
  avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
})

const goHome = () => {
  router.push('/')
}

const handleLogin = () => {
  // 登录逻辑
  router.push('/login')
}

const handleUserCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'messages':
      router.push('/user/messages')
      break
    case 'logout':
      // 退出登录逻辑
      isLogin.value = false
      break
  }
}
</script>

<style scoped>

.main-nav {
  background: #fff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 48px;
  box-sizing: border-box;
}

/* 如果使用滚动监听，可添加平滑过渡 */
.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 100%; /* 继承父容器高度 */
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
}

/* 调整导航菜单的内边距以适应新高度 */
.nav-menu a {
  padding: 6px 12px; /* 减小内边距 */
  font-size: 13px; /* 可选：稍微减小字体 */
}

/* 调整用户信息区域 */
.user-info {
  padding: 3px 6px;
}

/* 确保所有图标大小适配新高度 */
.nav-logo {
  font-size: 18px; /* 稍微减小Logo字体 */
}

.logo-icon {
  font-size: 20px;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
  margin-left: 40px;
}

.nav-menu a {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  text-decoration: none;
  color: #606266;
  border-radius: 4px;
  transition: all 0.3s;
  font-size: 14px;
}

.nav-menu a:hover {
  color: #409eff;
  background: rgba(64, 158, 255, 0.1);
}

.nav-menu a.active {
  color: #409eff;
  background: rgba(64, 158, 255, 0.1);
  font-weight: 500;
}

.nav-user {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.user-info:hover {
  background: rgba(0, 0, 0, 0.04);
}

.user-name {
  font-size: 14px;
  color: #606266;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>