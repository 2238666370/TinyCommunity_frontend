<template>
  <div class="login-container">
    <div class="login-wrapper">
      <div class="login-card">
        <!-- 左侧登录表单 -->
        <div class="login-form-section">
          <div class="form-header">
            <h1 class="form-title">用户登录</h1>
            <p class="form-subtitle">学习技术，分享经验</p>
          </div>

          <el-form
              :model="loginForm"
              ref="loginFormRef"
              label-width="0"
              class="login-form"
              :rules="formRules"
          >
            <!-- 邮箱 -->
            <el-form-item prop="email">
              <el-input
                  v-model="loginForm.email"
                  placeholder="请输入邮箱地址"
                  size="large"
                  :prefix-icon="Message"
                  class="form-input"
                  @keyup.enter="handleLogin"
              />
            </el-form-item>

            <!-- 密码 -->
            <el-form-item prop="password">
              <el-input
                  v-model="loginForm.password"
                  type="password"
                  placeholder="请输入密码"
                  size="large"
                  :prefix-icon="Lock"
                  class="form-input"
                  show-password
                  @keyup.enter="handleLogin"
              />
            </el-form-item>

            <!-- 验证码区域 -->
            <el-form-item prop="captcha">
              <div class="captcha-row">
                <el-input
                    v-model="loginForm.captcha"
                    placeholder="请输入右侧验证码"
                    size="large"
                    :prefix-icon="Key"
                    class="captcha-input"
                    @keyup.enter="handleLogin"
                />
                <div class="captcha-image-wrapper" @click="refreshCaptcha">
                  <img
                      :src="captchaImage"
                      alt="验证码"
                      class="captcha-img"
                  />
                  <div class="captcha-refresh">
                    <el-icon><Refresh /></el-icon>
                    <span>换一张</span>
                  </div>
                </div>
              </div>
            </el-form-item>

            <!-- 记住我 -->
            <div class="remember-row">
              <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
              <el-link type="primary" :underline="false" @click="handleForgetPassword">忘记密码？</el-link>
            </div>

            <!-- 登录按钮 -->
            <el-button
                type="primary"
                @click="handleLogin"
                size="large"
                class="login-btn"
                :loading="loading"
            >
              立即登录
            </el-button>

            <!-- 注册链接 -->
            <div class="register-row">
              <span>还没有账号？</span>
              <el-link type="primary" :underline="false" @click="handleRegister">立即注册</el-link>
            </div>
          </el-form>

          <!-- 第三方登录 -->
          <div class="social-login">
            <div class="divider">
              <span>其他登录方式</span>
            </div>
            <div class="social-icons">
              <el-tooltip content="微信登录" placement="top">
                <div class="social-icon wechat">
                  <el-icon><ChatDotRound /></el-icon>
                </div>
              </el-tooltip>
              <el-tooltip content="QQ登录" placement="top">
                <div class="social-icon qq">
                  <el-icon><Iphone /></el-icon>
                </div>
              </el-tooltip>
              <el-tooltip content="GitHub登录" placement="top">
                <div class="social-icon github">
                  <svg-icon icon-class="github" />
                </div>
              </el-tooltip>
            </div>
          </div>
        </div>

        <!-- 右侧图片区域 -->
        <div class="login-image-section">
          <div class="image-wrapper">
            <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="登录背景图"
                class="login-image"
            />
            <div class="image-overlay">
              <h2>欢迎来到编程社区</h2>
              <p>让学习更有效，让生活更美好</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue'
import { Message, Lock, Key, Refresh, ChatDotRound, Iphone } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import {useRouter} from "vue-router";
// 如果使用路由跳转，需要引入
// import { useRouter } from 'vue-router'

interface LoginForm {
  email: string
  password: string
  captcha: string
  remember: boolean
}

interface CaptchaResponse {
  status: string
  code: number
  info: string
  data: {
    captcha: string
    key: string
    timestamp: number
  }
}

interface LoginResponse {
  status: string
  code: number
  info: string
  data: {
    userId: number
    email: string
    sex: number
    userName: string
    photo: string | null
    accessToken: string
    refreshToken: string
  }
}

interface LoginParams {
  key: string
  email: string
  password: string
  code: string
}

// 表单数据
const loginForm = reactive<LoginForm>({
  email: '',
  password: '',
  captcha: '',
  remember: false
})

// 表单引用
const loginFormRef = ref<FormInstance>()

// 表单验证规则
const formRules: FormRules<LoginForm> = {
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, message: '密码长度至少8位', trigger: 'blur' }
  ],
  captcha: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 4, message: '验证码长度为4位', trigger: 'blur' }
  ]
}

// 状态
const loading = ref(false)
const captchaImage = ref('')
const captchaKey = ref('')
const captchaTimestamp = ref(0)

// 用户信息
const userInfo = ref({
  userId: 0,
  email: '',
  sex: 0,
  userName: '',
  photo: null as string | null,
  accessToken: '',
  refreshToken: ''
})

// 配置管理
const config = {
  apiBaseUrl: 'http://localhost:6060',
  apiPaths: {
    captcha: '/api/user/checkCode',
    login: '/api/user/login'
  },
  storageKeys: {
    token: 'access_token',
    refreshToken: 'refresh_token',
    userInfo: 'user_info',
    rememberEmail: 'remember_email'
  }
}

// 如果使用Vue Router
// const router = useRouter()

// 获取验证码
const fetchCaptcha = async () => {
  try {
    const response = await fetch(`${config.apiBaseUrl}${config.apiPaths.captcha}`, {
      method: 'GET',
      mode: 'cors', // 明确跨域模式，可选但推荐加上
      // 彻底删除headers里的Content-Type配置
    })

    if (!response.ok) {
      throw new Error(`验证码获取失败: ${response.status}`)
    }

    const result: CaptchaResponse = await response.json()
    console.log('验证码接口返回:', result); // 调试日志

    if (result.code === 200 && result.status === 'success') {
      // 保存验证码数据
      captchaImage.value = `data:image/png;base64,${result.data.captcha}`
      captchaKey.value = result.data.key
      captchaTimestamp.value = result.data.timestamp

      // 清空验证码输入框
      loginForm.captcha = ''
      return true
    } else {
      console.error('验证码获取失败:', result.info)
      return false
    }
  } catch (error) {
    console.error('验证码获取错误:', error)
    return false
  }
}

// 手动刷新验证码
const refreshCaptcha = async () => {
  loading.value = true
  try {
    const success = await fetchCaptcha()
    if (!success) {
      // 可以在这里添加错误提示
      console.error('验证码刷新失败')
    }
  } finally {
    loading.value = false
  }
}

// 保存用户信息到本地存储
const saveUserInfo = (data: LoginResponse['data']) => {
  // 保存Token
  localStorage.setItem(config.storageKeys.token, data.accessToken)
  localStorage.setItem(config.storageKeys.refreshToken, data.refreshToken)

  // 保存用户信息
  localStorage.setItem(config.storageKeys.userInfo, JSON.stringify({
    userId: data.userId,
    email: data.email,
    sex: data.sex,
    userName: data.userName,
    photo: data.photo
  }))

  // 更新响应式数据
  userInfo.value = { ...data }
}

// 处理登录成功
const handleLoginSuccess = (responseData: LoginResponse['data']) => {
  // 保存用户信息
  saveUserInfo(responseData)

  // 如果需要记住邮箱
  if (loginForm.remember) {
    localStorage.setItem(config.storageKeys.rememberEmail, loginForm.email)
  } else {
    localStorage.removeItem(config.storageKeys.rememberEmail)
  }

  // 登录成功后清除验证码数据
  captchaKey.value = ''
  captchaTimestamp.value = 0

  console.log('登录成功，用户信息:', responseData)

  // 登录成功处理逻辑
  // 1. 跳转到首页
  // router.push('/')

  // 2. 显示登录成功提示
  // ElMessage.success('登录成功')

  // 3. 更新全局状态（如使用Pinia）
  // userStore.setUserInfo(responseData)

  // 4. 重载页面或刷新数据
  // location.reload()

  return true
}

// 处理登录失败
const handleLoginFailure = (errorInfo: string) => {
  console.error('登录失败:', errorInfo)
  // 刷新验证码
  fetchCaptcha()
  // 显示错误提示
  // ElMessage.error(errorInfo || '登录失败')
  return false
}

// 处理登录
const handleLogin = async () => {
  if (!loginFormRef.value) return

  try {
    // 验证表单
    const valid = await loginFormRef.value.validate()
    if (!valid) return

    // 检查是否有验证码key
    if (!captchaKey.value) {
      console.error('验证码失效，请刷新验证码')
      await fetchCaptcha()
      return
    }

    loading.value = true

    // 构建登录参数
    const params: LoginParams = {
      key: captchaKey.value,
      email: loginForm.email,
      password: loginForm.password,
      code: loginForm.captcha
    }

    const queryParams = new URLSearchParams(params as any).toString()
    const loginUrl = `${config.apiBaseUrl}${config.apiPaths.login}?${queryParams}`

    // 调用登录接口
    const response = await fetch(loginUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP错误! 状态码: ${response.status}`)
    }

    const result: LoginResponse = await response.json()

    if (result.code === 200 && result.status === 'success') {
      // 登录成功
      return handleLoginSuccess(result.data)
    } else {
      // 登录失败
      return handleLoginFailure(result.info || '登录失败，请检查邮箱、密码和验证码')
    }
  } catch (error) {
    console.error('登录请求错误:', error)
    // 网络错误时刷新验证码
    await fetchCaptcha()
    // ElMessage.error('网络错误，请稍后重试')
    return false
  } finally {
    loading.value = false
  }
}
const router = useRouter()
// 处理注册
const handleRegister = () => {
  console.log('跳转到注册页面')
  // 实际项目中可能是路由跳转
  router.push('/register')
}

// 处理忘记密码
const handleForgetPassword = () => {
  console.log('跳转到忘记密码页面')
  // 实际项目中可能是路由跳转
  // router.push('/forget-password')
}

// 初始化
onMounted(async () => {
  // 检查是否有记住的邮箱
  const rememberedEmail = localStorage.getItem(config.storageKeys.rememberEmail)
  if (rememberedEmail) {
    loginForm.email = rememberedEmail
    loginForm.remember = true
  }

  // 获取验证码
  await fetchCaptcha()
})

// 如果需要，可以导出userInfo
// export { userInfo }
</script>

<style scoped>
.login-container {
  top: 0;
  left: 0;
  right: 0;
  width: 100%; /* 保持原来的宽度单位 */
  height: 100vh; /* 保持原来的高度单位 */
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow: hidden;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  border: 0; /* 确保无边框 */
  outline: 0; /* 确保无轮廓 */
}

.login-wrapper {
  width: 100%;
  max-width: 1200px;
  height: 700px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* 移除最大宽度限制，填满整个屏幕 */
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.login-card {
  width: 100%;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  overflow: hidden;
  transition: all 0.3s ease;
}

.login-card:hover {
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
  transform: translateY(-5px);
}

/* 左侧表单区域 */
.login-form-section {
  flex: 1;
  padding: 50px 60px;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.form-header {
  margin-bottom: 40px;
  text-align: center;
}

.form-title {
  font-size: 32px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 10px;
  background: linear-gradient(45deg, #409eff, #67c23a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.form-subtitle {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.login-form {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.form-input {
  width: 100%;
  margin-bottom: 20px;
}

:deep(.el-input__wrapper) {
  border-radius: 10px;
  height: 50px;
  font-size: 15px;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  border-color: #409eff;
  box-shadow: 0 0 0 1px #409eff;
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

/* 验证码区域 */
.captcha-row {
  display: flex;
  gap: 15px;
  align-items: center;
  width: 100%;
}

.captcha-input {
  flex: 1;
}

.captcha-image-wrapper {
  width: 140px;
  height: 50px;
  border: 1px solid #e4e7ed;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.captcha-image-wrapper:hover {
  border-color: #409eff;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(64, 158, 255, 0.1);
}

.captcha-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.captcha-refresh {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 12px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.captcha-image-wrapper:hover .captcha-refresh {
  opacity: 1;
}

/* 记住我 */
.remember-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  font-size: 14px;
}

:deep(.el-checkbox) {
  color: #666;
}

:deep(.el-link) {
  font-size: 14px;
  font-weight: 500;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 50px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 10px;
  background: linear-gradient(45deg, #409eff, #67c23a);
  border: none;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(64, 158, 255, 0.3);
  background: linear-gradient(45deg, #67c23a, #409eff);
}

/* 注册链接 */
.register-row {
  text-align: center;
  font-size: 14px;
  color: #666;
  margin-bottom: 30px;
  display: flex;
  align-items: center; /* 垂直居中对齐 */
  justify-content: center; /* 水平居中对齐 */
  gap: 5px; /* 元素间距 */
  height: 20px; /* 设置固定高度，确保一致 */
}

.register-row .el-link {
  margin-left: 5px;
  font-weight: 500;
}

/* 第三方登录 */
.social-login {
  margin-top: auto;
}

.divider {
  display: flex;
  align-items: center;
  margin: 20px 0;
  color: #999;
  font-size: 12px;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e4e7ed;
}

.divider span {
  padding: 0 15px;
}

.social-icons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 20px;
  color: white;
}

.social-icon:hover {
  transform: translateY(-3px) scale(1.1);
}

.wechat {
  background: #07c160;
}

.qq {
  background: #12b7f5;
}

.github {
  background: #24292e;
}

/* 右侧图片区域 */
.login-image-section {
  flex: 1;
  min-width: 0;
  position: relative;
  overflow: hidden;
}

.image-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
}

.login-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.login-card:hover .login-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  padding: 40px 30px;
}

.image-overlay h2 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 10px;
}

.image-overlay p {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

/* 页脚 */
.login-footer {
  margin-top: 30px;
  text-align: center;
  color: #666;
  font-size: 13px;
}

.login-footer p {
  margin: 5px 0;
}

.footer-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

:deep(.el-divider) {
  margin: 0 5px;
  background-color: #ccc;
}
</style>