<template>
  <div class="nav-bar">
    <button @click="goHome">去首页</button>
    <button @click="goAbout">去关于页</button>
    <button @click="goBack">后退</button>
    <button @click="goToUser(456)">用户456</button>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'NavBar',
  setup() {
    const router = useRouter()

    const goHome = () => {
      // 方法1：路径跳转
      router.push('/')

      // 方法2：命名路由跳转
      // router.push({ name: 'Home' })
    }

    const goAbout = () => {
      // 带查询参数
      router.push({
        path: '/about',
        query: { from: 'navbar', timestamp: Date.now() }
      })
    }

    const goBack = () => {
      router.back()  // 或 router.go(-1)
    }

    const goToUser = (id) => {
      router.push({
        name: 'User',
        params: { id: id }
      })
    }

    return { goHome, goAbout, goBack, goToUser }
  }
}
</script>