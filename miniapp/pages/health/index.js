const healthApi = require('../../api/health')

Page({
  data: {
    loading: false,
    submitLoading: false,
    showDialog: false,
    recordType: 'blood_pressure',
    list: [],
    typeOptions: [
      { label: '血压', value: 'blood_pressure' },
      { label: '血糖', value: 'blood_sugar' }
    ],
    form: {
      recordType: 'blood_pressure',
      recordTypeLabel: '血压',
      systolicValue: '',
      diastolicValue: '',
      singleValue: '',
      recordTime: ''
    }
  },

  onLoad() {
    this.getList()
  },

  onPullDownRefresh() {
    this.getList().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  async getList() {
    this.setData({ loading: true })
    try {
      const res = await healthApi.getHealthRecordList(this.data.recordType)
      this.setData({
        list: res || []
      })
    } catch (error) {
      console.error('获取健康记录失败', error)
      wx.showToast({
        title: '获取失败',
        icon: 'none'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  switchType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ recordType: type }, () => {
      this.getList()
    })
  },

  openCreateDialog() {
    this.setData({
      showDialog: true,
      form: {
        recordType: this.data.recordType,
        recordTypeLabel: this.data.recordType === 'blood_pressure' ? '血压' : '血糖',
        systolicValue: '',
        diastolicValue: '',
        singleValue: '',
        recordTime: ''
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
      'form.recordType': item.value,
      'form.recordTypeLabel': item.label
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

    if (form.recordType === 'blood_pressure') {
      if (!form.systolicValue || !form.diastolicValue) {
        wx.showToast({ title: '请输入完整血压值', icon: 'none' })
        return
      }
    } else {
      if (!form.singleValue) {
        wx.showToast({ title: '请输入血糖值', icon: 'none' })
        return
      }
    }

    if (!form.recordTime) {
      wx.showToast({ title: '请输入记录时间', icon: 'none' })
      return
    }

    const payload = {
      recordType: form.recordType,
      recordTime: form.recordTime,
      sourceType: 'manual'
    }

    if (form.recordType === 'blood_pressure') {
      payload.systolicValue = Number(form.systolicValue)
      payload.diastolicValue = Number(form.diastolicValue)
      payload.unit = 'mmHg'
    } else {
      payload.singleValue = Number(form.singleValue)
      payload.unit = 'mmol/L'
    }

    this.setData({ submitLoading: true })
    try {
      await healthApi.createHealthRecord(payload)
      wx.showToast({ title: '保存成功', icon: 'success' })
      this.setData({ showDialog: false })
      this.getList()
    } catch (error) {
      console.error('保存健康记录失败', error)
      wx.showToast({ title: '保存失败', icon: 'none' })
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
          content: '确定删除这条记录吗？',
          success: (res) => {
            if (res.confirm) {
              resolve(true)
            } else {
              reject(new Error('cancel'))
            }
          }
        })
      })

      await healthApi.deleteHealthRecord(id)
      wx.showToast({ title: '删除成功', icon: 'success' })
      this.getList()
    } catch (error) {
      if (!error || error.message !== 'cancel') {
        console.error('删除健康记录失败', error)
        wx.showToast({ title: '删除失败', icon: 'none' })
      }
    }
  }
})
