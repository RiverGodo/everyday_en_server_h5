import  postData  from "./postData";
// 获取方案答题
export function getSchemeQuestionList(payload) {
  return postData('api/v3.0/question/getSchemeQuestionList', payload)
}
// 添加方案题答案
export function addSchemeQuestionAnswers(payload) {
  return postData('api/v3.0/question/addSchemeQuestionAnswers', payload)
}
// 获取考试
export function getQuestionList(payload) {
  return postData('api/v3.0/question/getList', payload)
}
// 提交答案
export function submitAnswer(payload) {
  return postData('api/v3.0/question/submitAnswer', payload)
}
// 获取我的练习答案结果
export function getExerciseAnswerResult(payload) {
  return postData('api/v3.0/my_study/getExerciseAnswerResult', payload)
}

// 获取用户方案/测评答题记录
export function getUserEvaluationAnswers(payload) {
  return postData('api/v3.0/question/getUserEvaluationAnswers', payload)
}
//获取分级营测评报告
export function getAssessResult(payload){
  return postData('api/v3.0/question/getAssessResult', payload)
}
// 获取问题详情
export function getQuestionDetail(payload) {
  return postData('api/v3.0/my_study/getWrongQuestionDetail', payload)
}