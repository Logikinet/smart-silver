const authApi = require('../../api/auth')
const auth = require('../../utils/auth')

Page({
  data: {
    loading: false,
    mode: 'login',
    form: {
      mobile: '',
      password: '',
      confirmPassword: ''
    }
  },

  switchMode(e) {
    const nextMode = e.currentTarget.dataset.mode
    if (!nextMode || nextMode === this.data.mode) return

    this.setData({
      mode: nextMode,
      'form.password': '',
      'form.confirmPassword': ''
    })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`form.${field}`]: value
    })
  },

  async handleSubmit() {
    if (this.data.mode === 'login') {
      await this.handleLoginByPassword()
      return
    }
    await this.handleRegisterByPassword()
  },

  validateBaseFields() {
    const mobile = (this.data.form.mobile || '').trim()
    const password = (this.data.form.password || '').trim()

    if (!mobile) {
      wx.showToast({ title: '请输入手机号', icon: 'none' })
      return false
    }
    if (!/^1\d{10}$/.test(mobile)) {
      wx.showToast({ title: '请输入 11 位手机号', icon: 'none' })
      return false
    }

    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' })
      return false
    }

    if (password.length < 4 || password.length > 16) {
      wx.showToast({ title: '密码长度需 4-16 位', icon: 'none' })
      return false
    }

    return true
  },

  async handleLoginByPassword() {
    if (!this.validateBaseFields()) return

    const mobile = (this.data.form.mobile || '').trim()
    const password = (this.data.form.password || '').trim()
    this.setData({ loading: true })

    try {
      const loginRes = await authApi.loginByPassword({ mobile, password })
      await this.onLoginSuccess(loginRes, '登录成功')
    } catch (error) {
      console.error('登录失败', error)
      wx.showToast({ title: (error && error.msg) || '登录失败，请检查账号密码', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  async handleRegisterByPassword() {
    if (!this.validateBaseFields()) return

    const mobile = (this.data.form.mobile || '').trim()
    const password = (this.data.form.password || '').trim()
    const confirmPassword = (this.data.form.confirmPassword || '').trim()
    if (!confirmPassword) {
      wx.showToast({ title: '请再次输入密码', icon: 'none' })
      return
    }
    if (password !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' })
      return
    }

    this.setData({ loading: true })
    try {
      const loginRes = await authApi.registerByPassword({ mobile, password })
      await this.onLoginSuccess(loginRes, '注册并登录成功')
    } catch (error) {
      console.error('注册失败', error)
      wx.showToast({ title: (error && error.msg) || '注册失败，请稍后重试', icon: 'none' })
    } finally {
      this.setData({ loading: false })
    }
  },

  async onLoginSuccess(loginRes, successTitle) {
    const accessToken = loginRes.accessToken || ''
    const refreshToken = loginRes.refreshToken || ''

    if (!accessToken) {
      throw new Error('未获取到 accessToken')
    }

    auth.setAccessToken(accessToken)
    auth.setRefreshToken(refreshToken)

    try {
      const profile = await authApi.getProfile()
      auth.setProfile(profile)
    } catch (e) {
      console.warn('获取 profile 失败，但不影响继续进入系统', e)
    }

    wx.showToast({ title: successTitle, icon: 'success' })
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/index/index' })
    }, 500)
  }
})

