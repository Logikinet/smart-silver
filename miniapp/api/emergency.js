const request = require('../utils/request')

/**
 * 发起一键求助
 * @param {Object} data
 */
function createEmergencyRecord(data) {
  return request({
    url: '/app-api/silver/emergency/sos',
    method: 'POST',
    data
  })
}

/**
 * 获取最近一次求助记录
 */
function getLatestEmergencyRecord() {
  return request({
    url: '/app-api/silver/emergency/latest',
    method: 'GET'
  })
}

module.exports = {
  createEmergencyRecord,
  getLatestEmergencyRecord
}

