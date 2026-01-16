<template>
  <div class="stage_list_wrapper">
    <div class="no_study" v-if="scheme_list.length==0">
      <img class="no_study_img" src="https://sfile.tledu100.com/yytfk/wxa/images/study/no_study.png" />
      <div class="no_study_title">当前暂无历史记录</div>
    </div>
    <div class="study_plan" v-else>
      <div
        v-for="(item,index) in scheme_list"
        :key="index"
        class="block"
        @click="getStudy(item.id,index,item.scheme_id)"
      >
        <div class="top_title">第{{index+1}}阶段学习方案</div>
        <div class="bottom_title">
          <span class="left">{{item.create_time | timeFormate}}</span>
          <span class="right">天利指数 {{item.avg_difficulty}}TL</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getUserSchemeList } from "@/api/study.js";
import { datetimetodate } from "@/libs/timeFormate.js";
export default {
  data() {
    return {
      scheme_list: []
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.handleGetUserSchemeLists();
    },
    handleGetUserSchemeLists() {
      getUserSchemeList().then(res => {
        if (res.res_code === 1) {
          this.scheme_list = res.msg.list;
        } else {
          console.log("getUserSchemeList err");
        }
      });
    },
    getStudy(id, idx, schemeid) {
      let index = idx;
      let scheme = this.scheme_list;
      if (index === scheme.length - 1) {
        //如果点击最新的一条直接返回页面
        console.log(1)
        this.$router.push({
          name: "study"
        });
        return false;
      }
      
      let scheme_user_id = id;
      let scheme_id = schemeid;
      let history_report = {
        history_scheme_id: index > 0 ? scheme[index].scheme_id : 0,
        history_scheme_user_id: index > 0 ? scheme[index].id : 0,
        history_evaluation_user_id: index > 0 ? 0 : scheme[0].evaluation_user_id
      };
      history_report = JSON.stringify(history_report);
      this.$router.push({
        name: "historystudy",
        params: {
          scheme_user_id: scheme_user_id,
          stage_count: index + 1,
          scheme_id: scheme_id,
          history_report: history_report
        }
      });
    }
  },
  filters: {
    timeFormate: function(val) {
      return datetimetodate(val);
    }
  }
};
</script>

<style lang="less" scoped>
.stage_list_wrapper {
  background: #f5f5f5;
  min-height: 100vh;
}
.no_study {
  height: 100vh;
  background: white;
  overflow: hidden;
}
.no_study .no_study_img {
  width: 1.8rem;
  height: 1.3rem;
  display: block;
  margin: 0 auto;
  margin-top: 1.54rem;
}
.no_study .no_study_title {
  width: 2.6rem;
  font-family: PingFangSC-Regular;
  font-size: 0.15rem;
  color: #8c9095;
  text-align: center;
  margin: 0 auto;
  margin-top: 0.14rem;
}
.no_study .no_study_btn {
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
.study_plan {
  padding: 0.1rem;
}
.study_plan .block {
  background: #ffffff;
  border-radius: 0.05rem;
  height: 0.52rem;
  padding: 0.15rem;
  margin-top: 0.1rem;
}
/* top */
.top_title {
  font-family: PingFangSC-Regular;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
}
/* bottom */
.bottom_title {
  font-family: PingFangSC-Regular;
  font-size: 0.14rem;
  height: 0.4rem;
  line-height: 0.4rem;
}
.bottom_title .left {
  float: left;
  color: #8c9095;
}
.bottom_title .right {
  float: right;
  color: #8c9095;
}
</style>