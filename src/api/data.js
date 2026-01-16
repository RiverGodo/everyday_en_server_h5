import axios from '@/libs/api.request'
import Cookies from 'js-cookie'

const base_url_user = "https://api.tledu100.com/user_test/";

// var token = Cookies.get('token')
export const getTableData = () => {
  return axios.request({
    url: 'get_table_data',
    method: 'get'
  })
}

export const getModuleList = (payload) => {
  return axios.request({
    url: 'api/v3.0/module/getModuleList',
    method: 'post',
    data:payload
  })
}
// 获取能力分数
export const getScore = (payload) => {
  return axios.request({
    url: 'api/v3.0/module/getScore',
    method: 'post',
    data:payload
  })
}
// 获取banner列表
export const getBannerList = (payload) => {
  return axios.request({
    url: 'api/v1.0/banner/getBannerList',
    method: 'post',
    data:payload
  })
}

// 获取channel列表
export const getChannelList = (payload) => {
  return axios.request({
    url: 'api/v3.0/packages/getList',
    method: 'post',
    data:payload
  })
}

// 获取文章列表
export const getProductList = (payload) => {
  return axios.request({
    url: 'api/v3.0/product/getList',
    method: 'post',
    data:payload
  })
}

// 获取channel详情
export const getChannelDetail = (payload) => {
  return axios.request({
    url: 'api/v3.0/packages/getDetail',
    method: 'post',
    data:payload
  })
}


// 获取产品详情
export const getProductDetail = (payload) => {
  return axios.request({
    url: 'api/v3.0/product/getDetail',
    method: 'post',
    data:payload
  })
}

// 获取评论列表
export const getCommentList = (payload) => {
  return axios.request({
    url: 'api/v1.0/comment/getList',
    method: 'post',
    data:payload
  })
}


// 获取用户信息
export const getUserInfo = (payload) => {
  return axios.request({
    url: 'api/v1.0/user/getUserinfo',
    method: 'post',
    data:payload
  })
}

// 获取订阅列表
export const getSubscribeList = (payload) => {
  return axios.request({
    url: 'api/v1.0/my_package/getList',
    method: 'post',
    data:payload
  })
}

// 获取各种数量
export const getStudyRecordList = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_study/getRecord',
    method: 'post',
    data:payload
  })
}

// 获取我的文章
export const getMyProductList = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_package/getMyProductList',
    method: 'post',
    data:payload
  })
}

// web 支付
export const getWebSign = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_package/getWebSign',
    method: 'post',
    data:payload
  })
}

// 获取用户会员信息
export const getMemberInfo = (payload) => {
  return axios.request({
    url: base_url_user + 'api/user/getMemberInfo?user_id='+payload.user_id,
    method: 'GET'
  })
}


// 获取该用户可获取的所有优惠券

export const getMCoupons = (payload) => {
  return axios.request({
    url: base_url_user + 'api/user/mCoupons?member_type_id='+payload.member_type_id +"&user_id=" +payload.user_id,
    method: 'GET'
  })
}

// 获取我的专栏
export const getMyPackageList = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_package/getMyPackageList',
    method: 'post',
    data:payload
  })
}

export const getMyValueAddedBooks = (payload) => {
  return axios.request({
    url: 'api/v3.0/appreciation/myBooks',
    method: 'post',
    data:payload
  })
}


// 获取用户会员信息
export const coupons = (payload) => {
  return axios.request({
    url: base_url_user + 'api/user/coupons?user_id='+payload.user_id,
    method: 'GET'
  })
}


// 根据book_id 获取该图书的增值内容
export const getBookValueAddList = (payload) => {
  return axios.request({
    url: 'api/v3.0/appreciation/getContent',
    method: 'post',
    data:payload
  })
}

// 根据book_id 获取图书详情
export const getBookDetail = (payload) => {
  return axios.request({
    url: 'api/v3.0/appreciation/getBookInfo',
    method: 'post',
    data:payload
  })
}

// 获取签名
export const buyFree = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_package/buyFreeGoods',
    method: 'post',
    data:payload
  })
}

// 修改用户信息
export const setUserInfo = (payload) => {
  return axios.request({
    url: 'api/v1.0/user/setUserinfo',
    method: 'post',
    data:payload
  })
}


// 绑定手机号
export const bindPhone = (payload) => {
  return axios.request({
    url: 'api/v1.0/user/bindPhone',
    method: 'post',
    data:payload
  })
}

// 绑定手机号
export const getSMS = (payload) => {
  return axios.request({
    url: 'api/v1.0/user/sendSmsCode',
    method: 'post',
    data:payload
  })
}

// 获取错题本数据
export const getWrongNote = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_study/getWrongNote',
    method: 'post',
    data:payload
  })
}

// 获取生词本数据
export const getNewWordNote = (payload) => {
  return axios.request({
    url: 'api/v1.0/my_study/getNewWordNote',
    method: 'post',
    data:payload
  })
}

// 添加生词
export const addNewWord = (payload) => {
  return axios.request({
    url: 'api/v1.0/my_study/addNewWord',
    method: 'post',
    data:payload
  })
}

// 删除生词
export const removeNewWord = (payload) => {
  return axios.request({
    url: 'api/v1.0/my_study/removeNewWordNote',
    method: 'post',
    data:payload
  })
}


// 获取城市列表
export const getCityList = (payload) => {
  return axios.request({
    url: 'api/v1.0/city/getList',
    method: 'post'
  })
}


// 添加评论
export const addComment = (payload) => {
  return axios.request({
    url: 'api/v1.0/comment/addComment',
    method: 'post',
    data:payload
  })
}

// 获取学习记录列表
export const getExerciseDetailList = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_study/getExerciseDetail',
    method: 'post',
    data:payload
  })
}


// 获取签名
export const getSign = (payload) => {
  return axios.request({
    url: 'api/v3.0/my_package/getSign',
    method: 'post',
    data:payload
  })
}

//兑换
export const getExByCode = (payload) => {
  return axios.request({
    url: 'api/v3.0/user_bind/getExByCode',
    method: 'post',
    data:payload
  })
}


// 领取优惠券

export const getMCoupon = (payload) => {
  return axios.request({
    url: base_url_user + 'api/user/getMCoupon',
    method: 'post',
    data:payload
  })
}

// 预约训练营
export function subscribeCamp(payload) {
  return axios.request({
    url:'api/v3.0/packages/subscribe',
    method: 'post',
    data:payload
  })
}






