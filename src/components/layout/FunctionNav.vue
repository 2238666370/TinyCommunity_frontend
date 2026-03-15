<template>
  <div class="function-nav">
    <div class="nav-buttons">
      <el-button-group>
        <el-button type="primary" @click="goHome" :icon="HomeFilled">
          去首页
        </el-button>
        <el-button type="primary" @click="goAbout" :icon="InfoFilled">
          去关于页
        </el-button>
        <el-button @click="goBack" :icon="Back">
          后退
        </el-button>
        <el-button @click="goToUser(456)" :icon="User">
          用户456
        </el-button>
      </el-button-group>
    </div>

    <div class="nav-tools">
      <!-- 工具按钮 -->
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { HomeFilled, InfoFilled, Back, User } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goAbout = () => {
  router.push({
    path: '/about',
    query: { from: 'navbar', timestamp: Date.now() }
  })
}

const goBack = () => {
  router.back()
}

const goToUser = (id) => {
  router.push({
    name: 'User',
    params: { id: id }
  })
}
</script>

<style scoped>
/* 功能导航样式 */
</style>