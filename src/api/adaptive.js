
import  postData  from "./postData";
// 获取自适应测评题
export function getAdaptEvaluationQuestionList(payload){
  return postData('api/v3.0/question/getAdaptEvaluationQuestionList', payload)
}
// 提交自适应测评题，生成报告
export function submitAdaptEvaluation(payload){
  return postData('api/v3.0/question/submitAdaptEvaluation', payload)
}
// 获取自适应测评题报告
export function getAdaptEvaluationReport(payload){
  return postData('api/v3.0/question/getAdaptEvaluationReport', payload)
}

// 获取测评信息
export function getEvaluationInfo(payload){
  return postData('api/v3.0/product/getEvaluationInfo', payload)
}
