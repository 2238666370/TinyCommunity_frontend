<template>
  <footer class="main-footer">
    <div class="footer-container">
      <div class="footer-info">
        <p>编程社区，个人开发</p>
        <p>当前路由: {{ $route.path }}</p>
      </div>
      <div class="footer-links">
        <!-- 链接 -->
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
/* 页脚样式 */
</style>