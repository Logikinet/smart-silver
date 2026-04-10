const profileApi = require('../../api/profile')
const authApi = require('../../api/auth')
const auth = require('../../utils/auth')

Page({
  data: {
    loading: false,
    profile: null
  },

  onLoad() {
    this.getProfile()
  },

  onPullDownRefresh() {
    this.getProfile().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  async getProfile() {
    this.setData({ loading: true })
    try {
      const res = await profileApi.getProfile()
      this.setData({
        profile: res || null
      })
      auth.setProfile(res || null)
    } catch (error) {
      console.error('获取个人信息失败', error)
      wx.showToast({
        title: '获取个人信息失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  async handleLogout() {
    try {
      await new Promise((resolve, reject) => {
        wx.showModal({
          title: '提示',
          content: '确定退出登录吗？',
          success: (res) => {
            if (res.confirm) {
              resolve(true)
            } else {
              reject(new Error('cancel'))
            }
          }
        })
      })

      try {
        await authApi.logout()
      } catch (e) {
        console.warn('后端登出失败，继续清理本地登录态', e)
      }

      auth.clearAuth()

      wx.showToast({
        title: '已退出登录',
        icon: 'success'
      })

      setTimeout(() => {
        wx.reLaunch({
          url: '/pages/login/index'
        })
      }, 500)
    } catch (error) {
      if (error.message !== 'cancel') {
        console.error('退出登录失败', error)
        wx.showToast({
          title: '退出失败',
          icon: 'none'
        })
      }
    }
  }
})

