
import  postData  from "./postData";
// 获取阅读测评记录
export function getReportList(payload){
  return postData('api/v3.0/question/getReportList', payload)
}