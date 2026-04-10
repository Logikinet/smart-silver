const request = require('../utils/request')

/**
 * 手机号 + 密码登录
 */
function loginByPassword(data) {
  return request({
    url: '/app-api/member/auth/login',
    method: 'POST',
    data
  })
}

/**
 * 手机号 + 密码注册
 */
function registerByPassword(data) {
  return request({
    url: '/app-api/member/auth/register',
    method: 'POST',
    data
  })
}

/**
 * 重置密码
 */
function resetPassword(data) {
  return request({
    url: '/app-api/member/user/reset-password',
    method: 'PUT',
    data
  })
}

/**
 * 登出
 */
function logout() {
  return request({
    url: '/app-api/member/auth/logout',
    method: 'POST'
  })
}

/**
 * 刷新 token
 */
function refreshToken(refreshToken) {
  return request({
    url: `/app-api/member/auth/refresh-token?refreshToken=${encodeURIComponent(refreshToken)}`,
    method: 'POST'
  })
}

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
  loginByPassword,
  registerByPassword,
  resetPassword,
  logout,
  refreshToken,
  getProfile
}
