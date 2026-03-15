<template>
  <aside class="sidebar">
    <el-menu default-active="1" class="sidebar-menu" :router="true">
      <el-menu-item index="/dashboard">
        <el-icon><DataBoard /></el-icon>
        <span>仪表盘</span>
      </el-menu-item>
      <!-- 其他菜单项 -->
    </el-menu>
  </aside>
</template>

<script setup>
import { DataBoard, Document, Setting, QuestionFilled } from '@element-plus/icons-vue'
</script>

<style scoped>
/* 侧边栏样式 */
</style>