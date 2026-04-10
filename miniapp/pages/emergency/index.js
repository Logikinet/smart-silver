const emergencyApi = require('../../api/emergency')

Page({
  data: {
    loading: false,
    submitLoading: false,
    content: '',
    latestRecord: null
  },

  onLoad() {
    this.getLatestRecord()
  },

  onPullDownRefresh() {
    this.getLatestRecord().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  onInput(e) {
    this.setData({
      content: e.detail.value
    })
  },

  async getLatestRecord() {
    this.setData({ loading: true })
    try {
      const res = await emergencyApi.getLatestEmergencyRecord()
      this.setData({
        latestRecord: res || null
      })
    } catch (error) {
      console.error('获取求助记录失败', error)
      wx.showToast({
        title: '获取记录失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  async handleSOS() {
    this.setData({ submitLoading: true })

    try {
      const location = await this.getLocationSafe()
      await emergencyApi.createEmergencyRecord({
        emergencyType: 'manual_sos',
        content: this.data.content,
        lng: location.lng,
        lat: location.lat,
        address: location.address
      })

      wx.showToast({
        title: '求助已发出',
        icon: 'success'
      })

      this.setData({ content: '' })
      this.getLatestRecord()
    } catch (error) {
      console.error('发起求助失败', error)
      wx.showToast({
        title: '求助失败',
        icon: 'none'
      })
    } finally {
      this.setData({ submitLoading: false })
    }
  },

  getLocationSafe() {
    return new Promise((resolve) => {
      wx.getLocation({
        type: 'gcj02',
        success: (res) => {
          resolve({
            lng: res.longitude,
            lat: res.latitude,
            address: ''
          })
        },
        fail: () => {
          resolve({
            lng: null,
            lat: null,
            address: ''
          })
        }
      })
    })
  }
})
