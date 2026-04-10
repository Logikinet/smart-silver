const auth = require('./utils/auth')

App({
  globalData: {
    appName: '智享银龄'
  },

  onLaunch() {
    // 启动时只做轻量登录态检查
    // 不强制跳登录，避免影响开发调试
    console.log('智享银龄小程序启动')
  },

  /**
   * 是否已登录
   * @returns {boolean}
   */
  isLogin() {
    return auth.isLogin()
  }
})

