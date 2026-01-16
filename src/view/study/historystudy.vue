<template>
  <div>
     <study-schedule
        :page-type="2"
        :scheme="scheme"
        :stageCount="stage_count"
        :historyReport="history_report"
      ></study-schedule>
  </div>
</template>

<script>
import studySchedule from "@/components/study/studySchedule.vue";
export default {
  data(){
    return {
      scheme_id:0,
      scheme:{},
      scheme_user_id:0,
      stage_count:0,
      history_report:{}, //历史报告
    }
  },
  components:{
    studySchedule
  },
  created(){
    let routeParams = this.$route.params
    this.history_report = JSON.parse(routeParams.history_report),
    this.stage_count = Number(routeParams.stage_count),//第几阶段
    this.scheme = {
        scheme_id:Number(routeParams.scheme_id),//方案id
        scheme_user_id:Number(routeParams.scheme_user_id),//方案id
      }
  }
}
</script>

<style>

</style>