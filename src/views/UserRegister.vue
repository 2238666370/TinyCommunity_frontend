<template>
  <div class="register-container">
    <div class="register-wrapper">
      <div class="register-card">
        <!-- 左侧注册表单 -->
        <div class="register-form-section">
          <div class="form-header">
            <h1 class="form-title">用户注册</h1>
            <p class="form-subtitle">加入我们，开始技术之旅</p>
          </div>

          <el-form
              :model="registerForm"
              ref="registerFormRef"
              label-width="0"
              class="register-form"
              :rules="formRules"
          >
            <!-- 用户名 -->
            <el-form-item prop="userName" class="form-item-compact">
              <el-input
                  v-model="registerForm.userName"
                  placeholder="请输入用户名"
                  size="large"
                  :prefix-icon="User"
                  class="form-input"
                  @keyup.enter="handleRegister"
              />
            </el-form-item>

            <!-- 邮箱 -->
            <el-form-item prop="email" class="form-item-compact">
              <el-input
                  v-model="registerForm.email"
                  placeholder="请输入邮箱地址"
                  size="large"
                  :prefix-icon="Message"
                  class="form-input"
                  @keyup.enter="handleRegister"
              />
            </el-form-item>

            <!-- 密码 -->
            <el-form-item prop="password" class="form-item-compact">
              <el-input
                  v-model="registerForm.password"
                  type="password"
                  placeholder="请输入密码（至少8位）"
                  size="large"
                  :prefix-icon="Lock"
                  class="form-input"
                  show-password
                  @keyup.enter="handleRegister"
              />
            </el-form-item>

            <!-- 确认密码 -->
            <el-form-item prop="confirmPassword" class="form-item-compact">
              <el-input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  placeholder="请再次输入密码"
                  size="large"
                  :prefix-icon="Lock"
                  class="form-input"
                  show-password
                  @keyup.enter="handleRegister"
              />
            </el-form-item>

            <!-- 验证码区域 -->
            <el-form-item prop="code" class="form-item-compact">
              <div class="captcha-row">
                <el-input
                    v-model="registerForm.code"
                    placeholder="请输入右侧验证码"
                    size="large"
                    :prefix-icon="Key"
                    class="captcha-input"
                    @keyup.enter="handleRegister"
                />
                <div class="captcha-image-wrapper" @click="refreshCaptcha">
                  <img :src="captchaImage" alt="验证码" class="captcha-img" />
                  <div class="captcha-refresh">
                    <el-icon><Refresh /></el-icon>
                    <span>换一张</span>
                  </div>
                </div>
              </div>
            </el-form-item>

            <!-- 用户协议 -->
            <div class="agreement-row">
              <el-checkbox v-model="registerForm.agreed">
                我已阅读并同意
              </el-checkbox>
              <el-link type="primary" :underline="false" @click="showAgreement">
                《用户服务协议》
              </el-link>
            </div>

            <!-- 注册按钮 -->
            <el-button
                type="primary"
                @click="handleRegister"
                size="large"
                class="register-btn"
                :loading="loading"
            >
              立即注册
            </el-button>
          </el-form>
        </div>

        <!-- 右侧图片区域 -->
        <div class="register-image-section">
          <div class="image-wrapper">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="注册背景图" class="register-image" />
            <div class="image-overlay">
              <h2>欢迎加入编程社区</h2>
              <p>与技术同行，与未来同步</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue'
import { User, Message, Lock, Key, Refresh, ChatDotRound, Iphone } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import {useRouter} from "vue-router";

// 注册表单接口
interface RegisterForm {
  userName: string
  email: string
  password: string
  confirmPassword: string
  code: string
  agreed: boolean
}

// 验证码响应接口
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

// 注册请求参数接口
interface RegisterParams {
  key: string
  email: string
  password: string
  userName: string
  code: string
}

// 注册响应接口（根据您的描述，返回布尔值）
interface RegisterResponse {
  status: string
  code: number
  info: string
  data: boolean
}

// 表单数据
const registerForm = reactive<RegisterForm>({
  userName: '',
  email: '',
  password: '',
  confirmPassword: '',
  code: '',
  agreed: false
})

// 表单引用
const registerFormRef = ref<FormInstance>()

// 自定义验证规则：确认密码
const validateConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

// 自定义验证规则：用户协议
const validateAgreement = (rule: any, value: any, callback: any) => {
  if (!value) {
    callback(new Error('请阅读并同意用户协议'))
  } else {
    callback()
  }
}

// 表单验证规则
const formRules: FormRules<RegisterForm> = {
  userName: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度在2到20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, message: '密码长度至少8位', trigger: 'blur' },
    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
      message: '密码需包含大小写字母和数字', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 4, message: '验证码长度为4位', trigger: 'blur' }
  ],
  agreed: [
    { validator: validateAgreement, trigger: 'change' }
  ]
}

// 状态
const loading = ref(false)
const captchaImage = ref('')
const captchaKey = ref('')
const captchaTimestamp = ref(0)

// 配置管理
const config = {
  apiBaseUrl: 'http://localhost:6060',
  apiPaths: {
    captcha: '/api/user/checkCode',
    register: '/api/user/register'
  },
  storageKeys: {
    captchaKey: 'captcha_key_register'
  }
}

// 获取验证码
const fetchCaptcha = async () => {
  try {
    const response = await fetch(`${config.apiBaseUrl}${config.apiPaths.captcha}`, {
      method: 'GET',
      mode: 'cors',
    })

    if (!response.ok) {
      throw new Error(`验证码获取失败: ${response.status}`)
    }

    const result: CaptchaResponse = await response.json()
    console.log('验证码接口返回:', result)

    if (result.code === 200 && result.status === 'success') {
      // 保存验证码数据
      captchaImage.value = `data:image/png;base64,${result.data.captcha}`
      captchaKey.value = result.data.key
      captchaTimestamp.value = result.data.timestamp

      // 保存到本地存储
      localStorage.setItem(config.storageKeys.captchaKey, result.data.key)

      // 清空验证码输入框
      registerForm.code = ''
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

// 处理注册
const handleRegister = async () => {
  if (!registerFormRef.value) return

  try {
    // 验证表单
    const valid = await registerFormRef.value.validate()
    if (!valid) return

    // 检查是否有验证码key
    if (!captchaKey.value) {
      console.error('验证码失效，请刷新验证码')
      await fetchCaptcha()
      return
    }

    loading.value = true

    // 构建注册参数（根据您提供的URL结构）
    const params: RegisterParams = {
      key: captchaKey.value,
      email: registerForm.email,
      password: registerForm.password,
      userName: registerForm.userName,
      code: registerForm.code
    }

    // 构建查询字符串
    const queryParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      queryParams.append(key, value.toString())
    })

    const registerUrl = `${config.apiBaseUrl}${config.apiPaths.register}?${queryParams.toString()}`

    console.log('注册请求URL:', registerUrl)

    // 调用注册接口
    const response = await fetch(registerUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP错误! 状态码: ${response.status}`)
    }

    const result: RegisterResponse = await response.json()
    console.log('注册接口返回:', result)

    if (result.code === 200 && result.status === 'success') {
      // 注册成功处理
      handleRegisterSuccess(result.data)
    } else {
      // 注册失败处理
      handleRegisterFailure(result.info || '注册失败，请检查输入信息')
    }
  } catch (error) {
    console.error('注册请求错误:', error)
    // 网络错误时刷新验证码
    await fetchCaptcha()
    // 显示错误提示
    // ElMessage.error('网络错误，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 处理注册成功
const handleRegisterSuccess = (success: boolean) => {
  if (success) {
    console.log('注册成功')
    // 显示成功提示
    // ElMessage.success('注册成功！即将跳转到登录页面...')

    // 清除验证码数据
    captchaKey.value = ''
    captchaTimestamp.value = 0
    localStorage.removeItem(config.storageKeys.captchaKey)

    // 0.5秒后跳转到登录页面
    setTimeout(() => {
      router.push('/login')
      console.log('跳转到登录页面')
    }, 500)
  } else {
    handleRegisterFailure('注册失败，请重试')
  }
}
const router = useRouter()
// 处理注册失败
const handleRegisterFailure = (errorInfo: string) => {
  console.error('注册失败:', errorInfo)
  // 刷新验证码
  fetchCaptcha()
  // 显示错误提示
  // ElMessage.error(errorInfo)
}

// 显示用户协议
const showAgreement = () => {
  console.log('显示用户协议')
  // 实际项目中可能是打开对话框或跳转页面
  // dialogVisible.value = true
  // 或 router.push('/agreement')
}

// 跳转到登录页面
const handleLogin = () => {
  console.log('跳转到登录页面')
  // 实际项目中可能是路由跳转
  router.push('/login')
}

// 初始化
onMounted(async () => {
  // 尝试从本地存储获取验证码key
  const storedKey = localStorage.getItem(config.storageKeys.captchaKey)
  if (storedKey) {
    captchaKey.value = storedKey
  }

  // 获取验证码
  await fetchCaptcha()
})
</script>

<style scoped>
.register-container {
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow: hidden;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  border: 0;
  outline: 0;
}

.register-wrapper {
  width: 100%;
  max-width: 1200px;
  height: 700px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.register-card {
  width: 100%;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  overflow: hidden;
  transition: all 0.3s ease;
}

.register-card:hover {
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
  transform: translateY(-5px);
}

/* 左侧表单区域 - 重点修改这里 */
.register-form-section {
  flex: 1;
  padding: 20px 45px 35px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start; /* 确保内容靠上对齐 */
  min-width: 0;
}

/* 表单头部 - 稍微再减小一点底部间距，配合上移 */
.form-header {
  margin-bottom: 15px;
}

.form-title {
  font-size: 28px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  background: linear-gradient(45deg, #409eff, #e6a23c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.form-subtitle {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.register-form {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 输入框间距 - 大幅缩小 */
.form-input {
  width: 100%;
  margin-bottom: 10px; /* 原来是 20px */
}

/* 输入框高度 - 稍微降低 */
:deep(.el-input__wrapper) {
  border-radius: 10px;
  height: 44px; /* 原来是 50px */
  font-size: 14px; /* 原来是 15px */
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  border-color: #409eff;
  box-shadow: 0 0 0 1px #409eff;
}
/* 缩小红色错误提示字与输入框的间距 */
:deep(.el-form-item__error) {
  padding-top: 1px !important; /* 默认通常是4px，改小即可 */
  margin-top: 0 !important;
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

/* 验证码区域 */
.captcha-row {
  display: flex;
  gap: 12px; /* 原来是 15px */
  align-items: center;
  width: 100%;
  margin-bottom: 10px; /* 增加这个来控制验证码行的底部间距 */
}

.captcha-input {
  flex: 1;
}

.captcha-image-wrapper {
  width: 130px; /* 稍微缩小宽度 */
  height: 44px; /* 原来是 50px，与输入框高度一致 */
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
  font-size: 11px; /* 原来是 12px */
  padding: 3px; /* 原来是 4px */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.captcha-image-wrapper:hover .captcha-refresh {
  opacity: 1;
}

/* 用户协议 - 减小间距 */
.agreement-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px; /* 原来是 25px */
  margin-top: 5px; /* 增加一点顶部间距 */
  font-size: 13px; /* 原来是 14px */
  gap: 5px;
}


/* 注册按钮 - 减小高度和间距 */
.register-btn {
  width: 100%;
  height: 44px; /* 原来是 50px */
  font-size: 15px; /* 原来是 16px */
  font-weight: 500;
  border-radius: 10px;
  background: linear-gradient(45deg, #e6a23c, #409eff);
  border: none;
  margin-top: 5px;
  margin-bottom: 12px; /* 原来是 20px */
  transition: all 0.3s ease;
}

.register-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(230, 162, 60, 0.3);
  background: linear-gradient(45deg, #409eff, #e6a23c);
}

.divider span {
  padding: 0 15px;
}

/* 右侧图片区域 */
.register-image-section {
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

.register-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.register-card:hover .register-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  padding: 30px; /* 原来是 40px 30px */
}

.image-overlay h2 {
  font-size: 24px; /* 原来是 28px */
  font-weight: 600;
  margin-bottom: 8px; /* 原来是 10px */
}

.image-overlay p {
  font-size: 14px; /* 原来是 16px */
  opacity: 0.9;
  margin: 0;
}
</style>