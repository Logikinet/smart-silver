const chatApi = require('../../api/chat')

Page({
  data: {
    sessionId: null,
    messages: [],
    inputValue: '',
    sendLoading: false,
    scrollIntoView: ''
  },

  async onLoad(options) {
    await this.initSession()

    if (options && options.prefill) {
      try {
        const text = decodeURIComponent(options.prefill)
        this.setData({
          inputValue: text
        })
      } catch (e) {
        console.warn('prefill 解析失败', e)
      }
    }
  },

  onPullDownRefresh() {
    this.reloadMessages().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  async initSession() {
    try {
      const list = await chatApi.getSessionList()
      if (list && list.length > 0) {
        const sessionId = list[0].id
        this.setData({ sessionId })
        await this.reloadMessages()
        return
      }

      const sessionId = await chatApi.createSession({
        sessionTitle: '新的对话',
        sceneType: 'general'
      })
      this.setData({ sessionId })
    } catch (error) {
      console.error('初始化会话失败', error)
      wx.showToast({
        title: '初始化失败',
        icon: 'none'
      })
    }
  },

  async reloadMessages() {
    if (!this.data.sessionId) return
    try {
      const messages = await chatApi.getMessageList(this.data.sessionId)
      this.setData({
        messages: messages || []
      })
      this.scrollToBottom()
    } catch (error) {
      console.error('获取消息失败', error)
      wx.showToast({
        title: '获取消息失败',
        icon: 'none'
      })
    }
  },

  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  fillQuickText(e) {
    const text = e.currentTarget.dataset.text || ''
    this.setData({
      inputValue: text
    })
  },

  async handleSend() {
    const content = (this.data.inputValue || '').trim()
    if (!content) {
      wx.showToast({
        title: '请输入消息',
        icon: 'none'
      })
      return
    }

    this.setData({ sendLoading: true })

    try {
      const res = await chatApi.sendMessage({
        sessionId: this.data.sessionId,
        content
      })

      const newSessionId = res && res.session ? res.session.id : this.data.sessionId
      const userMessage = res && res.userMessage ? res.userMessage : null
      const assistantMessage = res && res.assistantMessage ? res.assistantMessage : null

      const messages = [...this.data.messages]
      if (userMessage) messages.push(userMessage)
      if (assistantMessage) messages.push(assistantMessage)

      this.setData({
        sessionId: newSessionId,
        messages,
        inputValue: ''
      })

      this.scrollToBottom()
    } catch (error) {
      console.error('发送消息失败', error)
      wx.showToast({
        title: '发送失败',
        icon: 'none'
      })
    } finally {
      this.setData({ sendLoading: false })
    }
  },

  scrollToBottom() {
    const messages = this.data.messages || []
    if (!messages.length) return
    const last = messages[messages.length - 1]
    this.setData({
      scrollIntoView: `msg-${last.id}`
    })
  }
})

