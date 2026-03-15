<template>
  <div class="user">
    <h1>用户页面</h1>
    <p>用户ID: {{ userId }}</p>
    <p>来自: {{ from }}</p>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'

export default {
  name: 'UserPage',
  setup() {
    const route = useRoute()

    // 获取路由参数
    const userId = route.params.id
    const from = route.query.from || '未知'

    return { userId, from }
  }
}
</script>