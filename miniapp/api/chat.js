const request = require('../utils/request')

/**
 * 创建会话
 * @param {Object} data
 */
function createSession(data = {}) {
  return request({
    url: '/app-api/silver/chat/session/create',
    method: 'POST',
    data
  })
}

/**
 * 获取会话列表
 */
function getSessionList() {
  return request({
    url: '/app-api/silver/chat/session/list',
    method: 'GET'
  })
}

/**
 * 获取消息列表
 * @param {number} sessionId
 */
function getMessageList(sessionId) {
  return request({
    url: `/app-api/silver/chat/message/list?sessionId=${sessionId}`,
    method: 'GET'
  })
}

/**
 * 发送消息
 * @param {Object} data
 */
function sendMessage(data) {
  return request({
    url: '/app-api/silver/chat/message/send',
    method: 'POST',
    data
  })
}

module.exports = {
  createSession,
  getSessionList,
  getMessageList,
  sendMessage
}

