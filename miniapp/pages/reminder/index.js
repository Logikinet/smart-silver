const reminderApi = require('../../api/reminder')

Page({
  data: {
    loading: false,
    submitLoading: false,
    list: [],
    showDialog: false,
    typeOptions: [
      { label: '用药提醒', value: 'medicine' },
      { label: '事项提醒', value: 'schedule' },
      { label: '复诊提醒', value: 'checkup' }
    ],
    form: {
      reminderType: 'medicine',
      reminderTypeLabel: '用药提醒',
      title: '',
      content: '',
      remindTime: ''
    }
  },

  onLoad() {
    this.getTodayReminders()
  },

  onPullDownRefresh() {
    this.getTodayReminders().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  async getTodayReminders() {
    this.setData({ loading: true })
    try {
      const res = await reminderApi.getTodayReminders()
      this.setData({
        list: res || []
      })
    } catch (error) {
      console.error('获取今日提醒失败', error)
      wx.showToast({
        title: '获取提醒失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  openCreateDialog() {
    this.setData({
      showDialog: true,
      form: {
        reminderType: 'medicine',
        reminderTypeLabel: '用药提醒',
        title: '',
        content: '',
        remindTime: ''
      }
    })
  },

  closeDialog() {
    this.setData({ showDialog: false })
  },

  onTypeChange(e) {
    const index = Number(e.detail.value)
    const item = this.data.typeOptions[index]
    this.setData({
      'form.reminderType': item.value,
      'form.reminderTypeLabel': item.label
    })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`form.${field}`]: value
    })
  },

  async submitForm() {
    const { form } = this.data
    if (!form.title) {
      wx.showToast({ title: '请输入提醒标题', icon: 'none' })
      return
    }
    if (!form.remindTime) {
      wx.showToast({ title: '请输入提醒时间', icon: 'none' })
      return
    }

    this.setData({ submitLoading: true })
    try {
      await reminderApi.createReminder({
        reminderType: form.reminderType,
        title: form.title,
        content: form.content,
        remindTime: form.remindTime,
        repeatRule: 'DAILY',
        status: 'enabled'
      })
      wx.showToast({ title: '创建成功', icon: 'success' })
      this.setData({ showDialog: false })
      this.getTodayReminders()
    } catch (error) {
      console.error('创建提醒失败', error)
      wx.showToast({ title: '创建失败', icon: 'none' })
    } finally {
      this.setData({ submitLoading: false })
    }
  },

  async handleDelete(e) {
    const id = e.currentTarget.dataset.id
    if (!id) return

    try {
      await new Promise((resolve, reject) => {
        wx.showModal({
          title: '提示',
          content: '确定删除这个提醒吗？',
          success: (res) => {
            if (res.confirm) {
              resolve(true)
            } else {
              reject(new Error('cancel'))
            }
          }
        })
      })

      await reminderApi.deleteReminder(id)
      wx.showToast({ title: '删除成功', icon: 'success' })
      this.getTodayReminders()
    } catch (error) {
      if (!error || error.message !== 'cancel') {
        console.error('删除提醒失败', error)
        wx.showToast({ title: '删除失败', icon: 'none' })
      }
    }
  }
})
