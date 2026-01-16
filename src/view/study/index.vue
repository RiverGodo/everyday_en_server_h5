<template>
  <div class="stydu_wrapper">
    <div class="no_study" v-if="is_study == 2">
      <img
        class="no_study_img"
        src="https://sfile.tledu100.com/yytfk/wxa/images/study/no_study.png"
      />
      <div class="no_study_title">当前暂无学习方案</div>
      <button class="no_study_btn" @click="handleObtainEvalua">测评获取</button>
    </div>
    <div v-if="is_study == 1">
      <div v-if="this.$route.query.schtype == 1">
        <study-schedule
          :page-type="1"
          :scheme="scheme"
          :stageCount="stage_count"
          :historyReport="history_report"
          :schemeList="scheme_list"
        ></study-schedule>
      </div>
      <div v-else>
        <new-study-schedule
          :page-type="1"
          :scheme="scheme"
          :stageCount="stage_count"
          :historyReport="history_report"
          :schemeList="scheme_list"
          :exerciseType="exercise_type"
        ></new-study-schedule>
        <pop-wind v-show="ispop" :onlyAdd="onlyAdd" :onlySubtraction="onlySubtraction" :suId="scheme_user_id"></pop-wind>
      </div>
    </div>
  </div>
</template>

<script>
import { getUserSchemeList, getDetailScheme } from "@/api/study.js";
import studySchedule from "@/components/study/studySchedule.vue";
import newStudySchedule from "@/components/study/newStudySchedule.vue";
import popWind from "@/components/study/popWind.vue"
export default {
  data() {
    return {
      active: 1,
      stage_count: 0,
      scheme_id: 0,
      scheme_user_id: 0,
      exercise_type:0,
      scheme: {},
      history_report: {}, //历史报告
      is_study: 2, //是否有测评报告 1 有 2没有
      first_in: false, // 是否为第一次进入学习页
      scheme_list: [],
      ispop: false,
      onlyAdd:true,
      onlySubtraction:true
    };
  },
  components: {
    studySchedule: studySchedule,
    newStudySchedule: newStudySchedule,
    popWind:popWind
  },
  created() {
    if (this.$route.query.schtype == 1) {
      getUserSchemeList({ scheme_id: parseInt(this.$route.query.schid) }).then(
        res => {
          if (res.res_code == 1) {
            let data = res.msg;
            this.scheme_list = res.msg.list;
            if (data && data.list.length > 0) {
              let len = data.list.length;
              let scheme = data.list[len - 1];
              this.stage_count = len;
              this.is_study = 1;
              this.scheme = {
                scheme_id: Number(scheme.scheme_id), //方案id
                scheme_user_id: Number(scheme.id) //方案id
              };
              this.history_report = {
                history_scheme_id: len > 1 ? data.list[len - 1].scheme_id : 0,
                history_scheme_user_id: len > 1 ? data.list[len - 1].id : 0,
                history_evaluation_user_id:
                  len > 1 ? 0 : data.list[0].evaluation_user_id
              };
              // console.log(this.history_report)
            }
          } else {
            console.log("getUserSchemeList error");
          }
        }
      );
    } else {
      getDetailScheme({ scheme_id: this.$route.query.schid }).then(res => {
        if (res.res_code == 1) {
          this.ispop = res.msg.is_popUp
          this.onlyAdd = res.msg.only_add	
          this.onlySubtraction = res.msg.only_subtraction
          this.is_study = 1;
          this.scheme_list = res.msg;
          this.scheme_user_id = res.msg.scheme_user_id
          this.exercise_type = res.msg.exercise_type
        }
        // console.log(this.ispop);
      });
    }
  },
  methods: {
    handleObtainEvalua() {
      this.$router.push({
        name: "stageExam"
      });
    },
    closePop() {
      this.ispop = false
    },
    showPop() {
      this.ispop = true
    }
  }
};
</script>

<style lang="less" scoped>
.stydu_wrapper {
  display: flow-root;
  .no_study {
    // width: 100%;
    .no_study_img {
      width: 1.8rem;
      height: 1.3rem;
      display: block;
      margin: 0 auto;
      margin-top: 1.54rem;
    }
    .no_study_title {
      width: 2.6rem;
      font-family: PingFangSC-Regular;
      font-size: 0.15rem;
      color: #8c9095;
      text-align: center;
      margin: 0 auto;
      margin-top: 0.14rem;
    }
    .no_study_btn {
      display: block;
      width: 1.63rem;
      height: 0.4rem;
      font-family: PingFangSC-Medium;
      font-size: 0.15rem;
      color: #ffffff;
      margin: 0 auto;
      margin-top: 0.4rem;
      letter-spacing: 0.005rem;
      text-align: center;
      line-height: 0.4rem;
      background: #f5a623;
      border-radius: 0.04rem;
    }
  }
}
</style>
