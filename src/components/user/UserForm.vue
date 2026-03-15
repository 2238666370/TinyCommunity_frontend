<template>
  <div class="user-form">
    <h2>用户表单</h2>

    <el-form :model="form" label-width="80px">
      <el-form-item label="用户名">
        <el-input
            v-model="form.username"
            placeholder="请输入用户名"
        />
      </el-form-item>

      <el-form-item label="邮箱">
        <el-input
            v-model="form.email"
            placeholder="请输入邮箱"
        />
      </el-form-item>

      <el-form-item label="密码">
        <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
        />
      </el-form-item>
    </el-form>

    <el-button type="primary" @click="handleSubmit">提交</el-button>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

interface FormData {
  username: string
  email: string
  password: string
}

const form = reactive<FormData>({
  username: '',
  email: '',
  password: ''
})

const handleSubmit = () => {
  console.log('表单数据:', form)
  // 这里可以调用API提交表单
}
</script>

<style scoped>
.user-form {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}
</style>