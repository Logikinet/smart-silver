const request = require('../utils/request')

/**
 * 获取今日提醒
 */
function getTodayReminders() {
  return request({
    url: '/app-api/silver/reminder/today',
    method: 'GET'
  })
}

/**
 * 创建提醒
 */
function createReminder(data) {
  return request({
    url: '/app-api/silver/reminder/create',
    method: 'POST',
    data
  })
}

/**
 * 更新提醒
 */
function updateReminder(data) {
  return request({
    url: '/app-api/silver/reminder/update',
    method: 'PUT',
    data
  })
}

/**
 * 删除提醒
 */
function deleteReminder(id) {
  return request({
    url: `/app-api/silver/reminder/delete?id=${id}`,
    method: 'DELETE'
  })
}

/**
 * 获取首页汇总
 */
function getHomeSummary() {
  return request({
    url: '/app-api/silver/home/summary',
    method: 'GET'
  })
}

module.exports = {
  getTodayReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  getHomeSummary
}
