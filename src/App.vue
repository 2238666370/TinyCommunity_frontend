<template>
  <div id="app">
    <main-nav/>
    <!-- 路由视图出口：页面会在这里显示 -->
    <router-view />
    <main-footer />
  </div>
</template>

<script>
import MainFooter from "@/components/layout/MainFooter.vue";
import MainNav from "@/components/layout/MainNav.vue";

export default {
  name: 'App',
  components: {MainNav, MainFooter},
  mounted() {
    // 可以在任何组件中访问路由
    console.log('当前路由:', this.$route)
  }
}
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  text-align: center;
  margin-top: 60px;
}

/* 导航链接样式 */
nav {
  padding: 20px;
  background: #f0f0f0;
}

nav a {
  margin: 0 10px;
  text-decoration: none;
  color: #2c3e50;
}

/* 当前激活的链接 */
.router-link-active {
  font-weight: bold;
  color: #42b983;
}

/* 精确匹配的激活链接 */
.router-link-exact-active {
  color: #ff6347;
}
</style>