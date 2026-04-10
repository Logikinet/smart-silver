const { request } = require('../utils/request')

/**
 * 获取健康记录列表
 * @param {string} recordType
 */
function getHealthRecordList(recordType) {
  const query = recordType ? `?recordType=${recordType}` : ''
  return request({
    url: `/app-api/silver/health-record/list${query}`,
    method: 'GET'
  })
}

/**
 * 获取趋势数据
 * @param {string} recordType
 */
function getHealthTrend(recordType) {
  return request({
    url: `/app-api/silver/health-record/trend?recordType=${recordType}`,
    method: 'GET'
  })
}

/**
 * 创建健康记录
 * @param {Object} data
 */
function createHealthRecord(data) {
  return request({
    url: '/app-api/silver/health-record/create',
    method: 'POST',
    data
  })
}

/**
 * 删除健康记录
 * @param {number} id
 */
function deleteHealthRecord(id) {
  return request({
    url: `/app-api/silver/health-record/delete?id=${id}`,
    method: 'DELETE'
  })
}

module.exports = {
  getHealthRecordList,
  getHealthTrend,
  createHealthRecord,
  deleteHealthRecord
}

