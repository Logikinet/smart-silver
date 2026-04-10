const reminderApi = require('../../api/reminder')

Page({
  data: {
    loading: false,
    summary: null
  },

  onLoad() {
    this.getSummary()
  },

  onShow() {
    this.getSummary()
  },

  onPullDownRefresh() {
    this.getSummary().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  async getSummary() {
    this.setData({ loading: true })
    try {
      const res = await reminderApi.getHomeSummary()
      this.setData({
        summary: res || null
      })
    } catch (error) {
      console.error('获取首页汇总失败', error)
      wx.showToast({
        title: '获取首页数据失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  goChat() {
    wx.navigateTo({
      url: '/pages/chat/index'
    })
  },

  goHealth() {
    wx.navigateTo({
      url: '/pages/health/index'
    })
  },

  goReminder() {
    wx.navigateTo({
      url: '/pages/reminder/index'
    })
  },

  goEmergency() {
    wx.navigateTo({
      url: '/pages/emergency/index'
    })
  },

  goChatWithText(e) {
    const text = e.currentTarget.dataset.text || ''
    wx.navigateTo({
      url: `/pages/chat/index?prefill=${encodeURIComponent(text)}`
    })
  }
})

