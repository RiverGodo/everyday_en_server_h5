<template>
  <div class="study_schedule">
    <!-- <div class="top">
      <div class="l-r">
        <div class="l top_title">
          第
          <span class="highlight">{{stageCount}}</span>
          阶段
          <img
            class="left_img"
            src="https://sfile.tledu100.com/yytfk/wxa/images/study/doll.png"
          />
        </div>
        <div class="r" @click="getHistoryStudy">
          <img class="right_img" src="https://sfile.tledu100.com/yytfk/wxa/images/study/history.png" />
        </div>
      </div>
    </div>-->
    <div v-for="(item, index) in schemeList" :key="index" class="content">
      <div @click="showStage(item.id,item.scheme_id)" class="content_open_top">
        <img class="top_img" src="https://sfile.tledu100.com/yytfk/wxa/images/progress/1.png" alt />
        <p>第{{index + 1}}阶段</p>
        <img class="end_img" src="../../assets/images/home/arrowmore.png" alt />
      </div>
      <div v-show="item.id == schemeID" class="content_end">
        <div class="l-r content_top">
          <div class="l content_l_title">
            <p>学习路径</p>
            <p @click="goFirst(item.evaluation_user_id)" v-show="index == 0">初始测评报告</p>
          </div>
          <!-- <div class="r content_r_title" data-history="true" @click="obtainReport">
          <img
            class="content_r_img"
            mode="aspectFill"
            src="https://sfile.tledu100.com/yytfk/wxa/images/study/find_report.png"
          />
          查看历史报告
          </div>-->
        </div>
        <div class="scheme" v-if="schedule.length > 0">
          <div v-for="(schedule_item, schedule_index) in schedule" :key="schedule_index">
            <div class="scheme_title">
              <img
                class="icon"
                :src="
                  `https://sfile.tledu100.com/yytfk/wxa/images/progress/${
                    is_buy ? schedule_item.progress_index : 'lock'
                  }.png`
                "
              />
              <span class="tip">{{ schedule_item.name }}</span>
            </div>
            <div class="scheme_content">
              <div
                class="scheme_content_course"
                v-for="(product_item,
                product_index) in schedule_item.product_list"
                :key="product_index + 'product'"
              >
                <span class="caption">{{ product_item.name }}</span>
                <div
                  class="player"
                  data-product="product_item.id"
                  @click="goStudy(product_item.id)"
                  v-if="is_buy || (product_index == 0 && schedule_index == 0)"
                >
                  <img class="icon" src="https://sfile.tledu100.com/yytfk/wxa/images/study/player.png" />
                  <span v-if="is_buy">播放</span>
                  <span v-else>试看</span>
                </div>
                <div v-else class="player">
                  <img class="icon" src="https://sfile.tledu100.com/yytfk/wxa/images/study/player.png" />
                  播放
                </div>
              </div>
              <div
                class="scheme_content_topic"
                v-for="(question_item,
                question_index) in schedule_item.question_list"
                :key="question_index"
              >
                <div class="captions">{{ question_item.description }}</div>
                <div class="scheme_content_topic_flex">
                  <div class="info caption">
                    天利指数
                    <span class="highlight">{{ question_item.tl }}TL</span>
                  </div>
                  <button
                    class="scheme_content_course_btn"
                    data-question="question_item.user_question_id"
                    data-isanswer="question_item.is_answer"
                    :style="{
                      background: question_item.is_answer
                        ? 'rgba(98,187,0,0.15)'
                        : 'rgba(245,166,35,0.15)',
                      color: question_item.is_answer ? '#62BB00' : '#F5A623'
                    }"
                    @click="goAnswer(question_item)"
                    v-if="
                      is_buy || (schedule_index == 0 && question_index == 0)
                    "
                  >
                    {{
                    question_item.is_answer
                    ? "已完成"
                    : is_buy
                    ? "去做题"
                    : "去试答"
                    }}
                  </button>

                  <button
                    v-else
                    class="no_buy"
                    data-status="3"
                    data-show="true"
                    @click="handleGet(3, true)"
                  >去做题</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="footer" v-if="schedule.length > 0">
          <button
            v-if="pageType == 1"
            class="content-footer"
            data-show="true"
            data-status="1"
            @click="handleGet(1, true)"
          >本阶段学习报告</button>
        </div>
      </div>
    </div>

    <modal
      :isShow="show_model"
      :imgSrc="
        `https://sfile.tledu100.com/yytfk/wxa/images/model/m${model_status}.png`
      "
      @closeModel="handleGet(1, false)"
    >
      <div class="model_title">
        <span v-if="model_status == 1">有未完成的题目，请完成所有的题目后领取</span>
        <span v-if="model_status == 2">尚未开始做题</span>
        <span v-if="model_status == 3">
          购买《阅读理解》书籍的用户，微信扫描正版验证码，验证后即可
          <span class="highlight">免费获取</span>学习方案
        </span>
      </div>
      <div class="model_btn" v-if="model_status == 2">
        <button class="model_btn_middle" data-show="false" @click="handleGet">
          <span>继续做题</span>
        </button>
      </div>
      <div class="model_btn" v-else>
        <!--	<button
			 class="model_btn_left"
			 data-history="{{false}}"
			 bindtap='obtainReport'
			 v-if="{{model_status==1}}"
			>
				<text>领取</text>
			</button>
			<button class="model_btn_left" v-if="{{model_status==3}}">
				<text>购买图书</text>
        </button>-->
        <button
          class="model_btn_middle"
          v-if="model_status == 1"
          @click="handleGet"
          data-show="false"
        >
          <span>继续做题</span>
        </button>
        <button class="model_btn_right" v-if="model_status == 3" @click="buy">
          <span>购买方案</span>
          <span class="no_book">（无实体书￥{{ NC.fixed2(price) }}）</span>
        </button>
      </div>
    </modal>
    <div class="block" style="height:1rem"></div>
  </div>
</template>

<script>
import { getUserSchemeInfo, submitSchemeEvaluation } from "@/api/study.js";
import modal from "@/components/modal/modal.vue";
export default {
  props: ["pageType", "scheme", "stageCount", "historyReport", "schemeList"],
  data() {
    return {
      is_buy: true,
      price: 200, //价格
      evaluate_id: 0,
      stage_count: 1, //当前阶段数
      is_show_exchange: false, //显示兑换
      is_show_get: false, //领取学习记录
      exchange: "", //兑换码
      show_model: false,
      model_status: 1, //当前弹框类型
      schedule: [], //方案
      schemeUser: 0,
      schemeId: 0,
      schemeID: 0
    };
  },
  components: {
    modal: modal
  },
  created() {
    getUserSchemeInfo({
      scheme_user_id: this.scheme.scheme_user_id,
      scheme_id: this.scheme.scheme_id
    }).then(res => {
      if (res.res_code == 1) {
        let data = res.msg;
        //替换掉所有的标签
        data.point_list.map(item => {
          let progress = 0;
          item.question_list.map(e => {
            progress += e.is_answer;
          });
          let p = progress / item.question_list.length;
          item.percentage = Number.isNaN(p) ? 1 : p;
          item.progress_index = Number(item.percentage.toFixed(1)) * 10 + 1;
        });
        this.scheme_id = data.scheme_id;
        this.evaluate_id = data.scheme_info.evaluate_id; //价格
        // this.is_buy = data.is_buy ? true : false;
        this.price = data.scheme_info.price; //价格
        this.schedule = data.point_list;
      }
    });
  },
  methods: {
    goFirst(id) {
      let report = this.historyReport;
      let url = {
        name: "stageReport",
        query: {
          page_type: 2
        }
      };
      // if (report.history_evaluation_user_id) {
      //   url.query.type = 1;
      //   url.query.scheme_id = this.schemeId;
      //   url.query.evaluation_user_id = report.history_evaluation_user_id;
      //   // url = `/exam/stageReport?page_type=2&type=1&evaluation_user_id=${report.history_evaluation_user_id}&scheme_id=${this.schemeId}`;
      // } else {
      url.query.type = 1;
      url.query.scheme_id = this.schemeId;
      url.query.scheme_user_id = this.schemeID;
      url.query.evaluation_user_id = id;
      // url = `/exam/stageReport?page_type=2&type=2&scheme_user_id=${report.history_scheme_user_id}&scheme_id=${report.history_scheme_id}`;
      // }
      this.$router.push(url);
    },
    getHistoryStudy() {
      // this.$router.push("/exam/stageList");
      this.$router.push({
        name: "stageList"
      });
    },
    showStage(id, sid) {
      if (id == this.schemeID) {
        this.schemeID = -1;
      } else {
        this.schemeID = id;
        getUserSchemeInfo({
          scheme_user_id: id,
          scheme_id: sid
        }).then(res => {
          if (res.res_code == 1) {
            let data = res.msg;
            //替换掉所有的标签
            data.point_list.map(item => {
              let progress = 0;
              item.question_list.map(e => {
                progress += e.is_answer;
              });
              let p = progress / item.question_list.length;
              item.percentage = Number.isNaN(p) ? 1 : p;
              item.progress_index = Number(item.percentage.toFixed(1)) * 10 + 1;
            });
            this.scheme_id = data.scheme_id;
            this.evaluate_id = data.scheme_info.evaluate_id; //价格
            // this.is_buy = data.is_buy ? true : false;
            this.price = data.scheme_info.price; //价格
            this.schedule = data.point_list;
          }
        });
      }
    },
    obtainReport() {
      let report = this.historyReport;
      let url = {
        name: "stageReport",
        query: {
          page_type: 2
        }
      };
      // if (report.history_evaluation_user_id) {
      //   url.query.type = 1;
      //   url.query.scheme_id = this.schemeId;
      //   url.query.evaluation_user_id = report.history_evaluation_user_id;
      //   // url = `/exam/stageReport?page_type=2&type=1&evaluation_user_id=${report.history_evaluation_user_id}&scheme_id=${this.schemeId}`;
      // } else {
      url.query.type = 2;
      url.query.scheme_id = this.schemeId;
      url.query.scheme_user_id = this.schemeID;
      url.query.evaluation_user_id = report.history_scheme_id;
      // url = `/exam/stageReport?page_type=2&type=2&scheme_user_id=${report.history_scheme_user_id}&scheme_id=${report.history_scheme_id}`;
      // }
      this.$router.push(url);
    },
    handleGet(curentStatus, curentShow) {
      let status = curentStatus;
      //如果是历史进入直接跳转
      if (status == 1 && this.pageType == 2) {
        this.obtainReport();
      } else {
        let schedule = this.schedule;
        let percentageadd = 0;
        this.schedule.map(item => {
          percentageadd += item.percentage;
        });
        //全部题做完后方可领取测评报告
        if (percentageadd !== schedule.length) {
          this.show_model = curentShow;
          this.model_status = status || 1;
        } else {
          if (this.submitFlag) {
            return;
          }
          this.submitFlag = true;
          submitSchemeEvaluation({ scheme_user_id: this.schemeID }).then(
            res => {
              this.submitFlag = false;
              this.obtainReport();
            }
          );
        }
      }
    },
    goStudy(product_id) {
      this.$router.push({
        name: "product",
        query: {
          is_scheme: true,
          product_id: product_id
        }
      });
    },
    goAnswer(question_item) {
      if (question_item.is_answer) {
        this.$router.push({
          name: "examResult",
          query: {
            status: 1,
            type: 2,
            object_id: this.schemeUser,
            user_question_id: question_item.user_question_id,
            schid: this.$route.query.schid,
            schtype: this.$route.query.schtype
          }
        });
      } else {
        this.$router.push({
          name: "normalExam",
          query: {
            status: 1,
            type: 2,
            object_id: this.schemeUser,
            user_question_id: question_item.user_question_id,
            schid: this.$route.query.schid,
            schtype: this.$route.query.schtype
          }
        });
      }
    }
  },
  mounted() {
    this.schemeID = this.scheme.scheme_user_id;
    this.submitFlag = false; // 防止多次提交答案
  },
  watch: {
    scheme: {
      handler(newVal, oldVal) {
        (this.schemeId = newVal.scheme_id),
          (this.schemeUser = newVal.scheme_user_id);
      },
      immediate: true
    }
  }
};
</script>

<style lang="less" scoped>
.study_schedule {
  // padding-bottom: 0.2rem;
  background: #f5f5f5;
  // height: 5.2rem;
  min-height: 100vh;
  .highlight {
    color: #f5a623;
  }

  .l-r {
    // width: 100%;
    height: 0.25rem;
  }
  .l-r .l {
    float: left;
  }
  .l-r .r {
    float: right;
  }
  /* top */
  .top {
    padding: 0 0.15rem 0 0.21rem;
    height: 0.36rem;
    line-height: 0.36rem;
    background: rgba(245, 245, 247, 0.85);
  }
  .top .top_title {
    height: 0.36rem;
    line-height: 0.36rem !important;
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #8c9095;
    line-height: 0.14rem;
  }

  .top .left_img {
    width: 0.09rem;
    height: 0.06rem;
  }
  .top .right_img {
    width: 0.18rem;
    height: 0.16rem;
  }
  /* content */
  .content {
    // padding: 0 15px 0 21px;
    padding-left: 0.1rem;
    padding-right: 0.1rem;
    padding-top: 0.1rem;
    .content_open_top {
      height: 0.52rem;
      display: flex;
      align-items: center;
      background: #ffffff;
      border-radius: 0.05rem 0.05rem 0 0;
      border-radius: 0.05rem 0.05rem 0rem 0rem;
      margin: 0 auto;
      width: 3.55rem;
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.16rem;
        color: #030303;
        letter-spacing: 0;
      }
      .top_img {
        width: 0.14rem;
        margin-left: 0.15rem;
        margin-right: 0.15rem;
      }
      .end_img {
        height: 0.12rem;
        margin-left: auto;
        margin-right: 0.15rem;
      }
    }
  }
  .content .content_top {
    // margin: 0.15rem 0;
    padding-top: 0.1rem;
    margin-left: 0.15rem;
    margin-bottom: 0.18rem;
  }
  .content_end {
    background: rgba(255, 255, 255, 0.7);
    border-radius: 0rem 0rem 0.05rem 0.05rem;
  }
  .content .content_l_title {
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #030303;
    letter-spacing: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 93%;
  }
  .content .content_r_title {
    font-family: PingFangSC-Regular;
    font-size: 0.12rem;
    color: #8c9095;
    letter-spacing: 0;
    line-height: 0.18rem;
  }
  .content .content_r_title .content_r_img {
    width: 0.12rem;
    height: 0.145rem;
    position: relative;
    top: 0.025rem;
  }
  /* scheme */
  .content .scheme {
    padding-left: 0.09rem;
    margin-bottom: 0.1rem;
    border-left: 0.01rem solid #e8e9ea;
    margin-left: 0.22rem;
  }
  .content .scheme .scheme_title {
    position: relative;
    left: -0.17rem;
    top: -0.065rem;
  }
  .content .scheme .scheme_title .tip {
    opacity: 0.8;
    font-family: PingFangSC-Medium;
    font-size: 0.14rem;
    color: #f5a623;
    line-height: 0.24rem;
  }
  .content .scheme .scheme_content {
    text-align: right;
    // margin-left: 0.09rem;
    margin-bottom: 0.2rem;
  }

  .content .scheme .scheme_content .scheme_content_course {
    padding: 0.1rem 0;
    border-bottom: 0.01rem solid #f5f5f5;
    display: flex;
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #030303;
  }
  .scheme_content_course .player {
    opacity: 0.8;
    font-family: PingFangSC-Medium;
    font-size: 0.12rem;
    color: #f5a623;
    line-height: 0.21rem;
    width: 0.74rem;
  }
  .scheme_content_course .player .icon {
    width: 0.15rem;
    height: 0.15rem;
    vertical-align: sub;
  }
  /* scheme_content */
  .scheme_content {
    // background: #ffffff;
    // box-shadow: 0 0 0.04rem 0 rgba(140, 144, 149, 0.2);
    // border-radius: 0.05rem;
    padding: 0.1rem;
    padding-left: 0.05rem;
  }
  .scheme_content .caption {
    flex-grow: 1;
    text-align: left;
  }
  .captions {
    text-align: left;
    width: 2.75rem;
    /* overflow: hidden;
	word-break:break-all;
	text-overflow:ellipsis;
	white-space: nowrap; */
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #030303;
    letter-spacing: 0;
    margin-bottom: 0.1rem;
  }

  .scheme_content .scheme_content_course_btn {
    padding: 0;
    font-size: 0.105rem;
    width: 0.6rem;
    background: #f5a623;
    // color: #fff;
    height: 0.235rem;
    line-height: 0.235rem;
    border-radius: 0.02rem;
  }
  .scheme_content .no_buy {
    padding: 0;

    font-size: 0.105rem;
    width: 0.6rem;
    background: rgba(140, 144, 149, 0.15);
    color: #8c9095;
    height: 0.235rem;
    line-height: 0.235rem;
  }
  /* scheme_content scheme_content_topic */
  .scheme_content_topic {
    padding: 0.045rem 0;
    border-bottom: 0.01rem solid #f5f5f5;
    padding-bottom: 0.15rem;
    padding-top: 0.15rem;
  }
  .scheme_content_topic .scheme_content_topic_flex {
    display: flex;
    height: 0.26rem;
    line-height: 0.26rem;
  }
  .scheme_content_topic .caption {
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #030303;
  }
  .scheme_content_topic .info {
    font-family: PingFangSC-Regular;
    font-size: 0.12rem;
    color: #8c9095;
  }
  .content .scheme .scheme_title .progressd {
    display: inline-block;
    line-height: 0.135rem;
    text-align: center;

    width: 0.18rem;
    height: 0.18rem;
    border-radius: 0.275rem;
    background: white;
  }
  .content .scheme .scheme_title .icon {
    width: 0.14rem;
    height: 0.14rem;
    background: white;
    position: relative;
    top: 0.025rem;
  }
  .content .scheme .scheme_title .tip {
    margin-left: 0.1rem;
  }
  /* footer */
  .footer {
    height: 0.36rem;
    width: 100%;
    padding-bottom: 0.3rem;
  }
  .content-footer {
    display: block;
    font-size: 0.15rem;
    width: 1.5rem;
    height: 0.36rem;
    line-height: 0.35rem;
    background: white;
    color: #f5a623;
    margin: 0 auto;
    margin-top: 0.15rem;
    /* margin-bottom: 0.65rem; */
    letter-spacing: 0.0054rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.065rem;
  }
  .column-footer2 {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-left: 0.2rem;
    padding-right: 0.1rem;
    box-sizing: border-box;
    position: fixed;
    left: 0;
    bottom: 0;
    background: #fff;
    width: 100%;
    height: 0.5rem;
    border-top: 1px solid #f5f5f5;
    z-index: 300;
  }

  .column-footer-price-content {
    flex: 1;
    display: flex;
    flex-direction: row;
    align-items: flex-end;
  }

  .column-footer-price {
    font-size: 0.15rem;
    color: #030303;
    letter-spacing: 0.005rem;
  }

  .column-footer-price-original {
    margin-left: 0.05rem;
    margin-bottom: 0.02rem;
    font-size: 0.1rem;
    color: #8c9095;
    letter-spacing: 0;
    text-decoration: line-through;
  }

  .column-footer-btn2 {
    font-size: 0.15rem;
    width: 1.6rem;
    background: #f5a623;
    color: #fff;
    letter-spacing: 0.0054rem;
  }
  /* model */
  .model_title {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #8c9095;
    letter-spacing: 0.005rem;
    text-align: center;
    text-align: center;
    padding: 0 0.4rem;
    margin: 0.15rem 0 0.25rem 0;
  }

  .model_btn {
    padding: 0 0.3rem;
    text-align: center;
  }
  .model_btn .model_btn_middle {
    margin: 0 auto;
    width: 1.63rem;
    height: 0.36rem;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.065rem;
    background: white;
    color: #f5a623;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
  }
  .model_btn .model_btn_left {
    float: left;
    width: 1.2rem;
    height: 0.36rem;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.065rem;
    background: white;
    color: #f5a623;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
  }
  .model_btn .model_btn_right {
    float: center;
    background: #f5a623;
    width: 1.76rem;
    height: 0.38rem;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.065rem;
    color: #ffffff;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
  }
  .ios_btn {
    background: #f7f7f7 !important;
    color: #939297 !important;
    border: 1px solid #f7f7f7 !important;
  }
  .no_book {
    margin-top: -0.24rem;
    display: block;
    font-family: PingFangSC-Regular;
    font-size: 0.075rem;
    color: #ffffff;
    text-align: center;
  }
}
</style>
