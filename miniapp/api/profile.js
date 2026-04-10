const request = require('../utils/request')

/**
 * 获取当前用户信息
 */
function getProfile() {
  return request({
    url: '/app-api/silver/auth/profile',
    method: 'GET'
  })
}

module.exports = {
  getProfile
}