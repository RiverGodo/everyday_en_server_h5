import  postData  from "./postData";
// 获取用户测评信息
export function getUserSchemeList(params={}) {
  return postData('api/v3.0/question/getUserSchemeList',params)
}
// 获取测评题
export function getEvaluationQuestionList(params={}) {
  return postData('api/v3.0/question/getEvaluationQuestionList',params)
}
// 获取学习方案信息
export function getUserSchemeInfo(params={}) {
  return postData('api/v3.0/question/getUserSchemeInfo',params)
}
// 获取测评报告
export function getEvaluationReport(payload) {
  return postData('api/v3.0/question/getEvaluationReport', payload)
}

// 提交用户测评并生成报告 仅用第一次
export function submitEvaluation(payload) {
  return postData('api/v3.0/question/submitEvaluation', payload)
}

// 一轮 获取测评题(新)

export function getNewEvaluationQuestionList(payload) {
  return postData('api/v3.0/question/getNewEvaluationQuestionList', payload)
}

export function submitNewEvaluation(payload) {
  return postData('api/v3.0/question/submitNewEvaluation', payload)
}

export function getNewEvaluationReport(payload) {
  return postData('api/v3.0/question/getNewEvaluationReport', payload)
}
// 学习方案列表
export function getListScheme(payload) {
  return postData('api/v3.0/scheme/getList', payload)
}

//方案详情
export function getDetailScheme(payload) {
  return postData('api/v3.0/scheme/getDetail', payload)
}

//方案阶段详情
export function getStageScheme(payload) {
  return postData('api/v3.0/scheme/getStage', payload)
}


//方案测评生成下阶段方案(新)
export function submitSchemeEvaluationNew(payload) {
  return postData('api/v3.0/question/submitSchemeEvaluationNew', payload)
}

//方案测评生成下阶段方案
export function submitSchemeEvaluation(payload) {
  return postData('api/v3.0/question/submitSchemeEvaluation', payload)
}

// 获取 banner 默认的测评
export function getDefaultExercise(payload) {
  return postData('api/v3.0/question/getDefaultExercise', payload)
}

//创建方案试题
export function createSchemeQuestion(payload) {
  return postData('api/v3.0/question/createSchemeQuestion', payload)
}