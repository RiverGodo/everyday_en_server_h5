<template>
  <div class="stage_exam_wrapper">
    <div v-if="exam_status==1" class="img_auto">
      <div class="intros">
        <img class="all_img" src="https://sfile.tledu100.com/yytfk/wxa/images/examSingle/detail2.jpg" />
        <div class="fiexd_bottom">
          <button class="bottom_btn eval" @click="checkTab(2)">去测评</button>
        </div>
      </div>
    </div>
    <div v-if="exam_status == 2" class="img_auto">
      <div class="exam-category-wrap">
        <span class="exam-title">{{testInfo.exercise_name||'英语阅读能力测试'}}</span>
        <div
          class="exam-info"
        >共计{{question_total_count || 10}}道题，约{{testInfo.topic_time || 15}}分钟答题时间</div>
        <div class="exam-category-container">
          <div
            class="exam-category-title"
          >{{testInfo.exercise_describe||`系统自动计算学生阅读能力，输出学生阅读测评报告，给出细化提分建议，学生针对性练习提升`}}</div>
          <div class="exam-category-item">
            <span class="exam-category-item-name">单选题</span>
            <span class="exam-category-item-score">{{question_total_count || 25}}道</span>
          </div>
        </div>
      </div>
      <button class="bottom_btn" @click="checkTab(3)">开始测评</button>
    </div>
    <div v-show="exam_status == 3" class="page_exam_wrap">
      <div class="exam_header">
        <div class="exam_timer">
          <img
            class="exam_timer_icon"
            mode="aspectFill"
            src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/time.png"
          />
          <span class="exam_header_text">{{current_time | secondformat}}</span>
        </div>
        <div>
          <span class="current_question_num">{{currentGroupBindIndex+1}}</span>
          <span class="exam_header_text">/ {{testInfo.question_count || 10}}</span>
        </div>
      </div>
      <div class="swiper-container swiper-container-single exam_body my-swipe">
        <div class="swiper-wrapper">
          <div class="swiper-slide" v-for="(group , group_idx) in questionGroup" :key="group_idx">
            <exam-simple-question
              :question="group.question_value"
              v-if="group.groupTemplete == 3"
              @singleSelectEvent="singleSelect"
            ></exam-simple-question>
          </div>
        </div>
      </div>
      <div class="statistics-footer">
        <button
          class="statistics-footer-btn"
          v-if="question_total_count != (currentGroupBindIndex+1)"
          @click="nextSubject(currentGroupBindIndex,'move')"
        >下一题</button>
        <button class="statistics-footer-btn" v-else @click="getReport">提交领取测评报告</button>
      </div>
      <div class="help" v-if="showHelp" @click="closeHelp">
        <img
          class="tipPng"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/right.png"
        />
        <img
          class="tipPng"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/left.png"
        />
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from "swiper";
import examSimpleQuestion from "@/components/exam/examSimpleQuestion.vue";
import * as studyApi from "@/api/study.js";
import * as adaptiveApi from "@/api/adaptive.js";
export default {
  data() {
    return {
      testInfo: {},
      exam_status: 0,
      timer: 0,
      evaluation_id: 1502, //测评id
      is_first: 0, //是否首次作答 0,1
      theta: [], //根据结果传入，首次可不填
      answers_list: [], //用户选择的答案数组
      student_score: [], //学生做题，0错 1对，首次可不填
      question_list: [], //学生做题题号首次可不填
      answer_times: [], //	学生做题时间数组
      currentGroupIndex: 0, //当前组第几题
      questionGroup: [], //所有题的数组
      current_time: 0, //定时器当前时间
      every_time: 0, //每道题的时间
      currentGroupBindIndex: 0, // 当前题号
      question_already_get_num: 0, // 当前共请求题数
      question_total_count: 10, //总题数
      show_model: false,
      showHelp: false, //显示帮助
      //结束
      exam_category_mode: {},
      show_img: true,
      mySwiper: undefined,
      touch_param: {},
      touchnow: false
    };
  },
  components: {
    examSimpleQuestion: examSimpleQuestion
  },
  mounted() {
    this.every_time = 0;
    this.is_first = 1; //是否首次作答 0,1
    this.theta = []; //根据结果传入，首次可不填
    this.student_score = []; //学生做题，0错 1对，首次可不填
    this.question_list = []; //学生做题题号首次可不填
    this.answer_times = []; //学生做题题号首次可不填
    this.evaluation_id = +this.$route.query.exercise_id;
    this.exercise_type = +this.$route.query.exercise_type; // 用于判断新旧接口调用
    this.init();
    let vm = this;
    this.mySwiper = new Swiper(`.swiper-container-single`, {
      loop: false,
      observer: true,
      observeParents: true,
      observeSlideChildren: true,
      touchRatio: 0,
      updateOnWindowResize: true,
      // 如果需要滚动条
      scrollbar: ".swiper-scrollbar",
      on: {
        touchStart: function(event) {
          vm.mySwiper.autoplay.stop();
          vm.touch_param.startX = event.changedTouches[0].pageX;
        },
        touchEnd: function(event) {
          if (!vm.touchnow) {
            vm.touchnow = true;
            setTimeout(function() {
              // vm.mySwiper.autoplay.start();
              vm.touchnow = false;
              // console.log('Swiper touchEnd');
            }, 100);
          }
          // vm.mySwiper.autoplay.start();
          if (vm.touch_param.startX - event.changedTouches[0].pageX > 50) {
            if (vm.isNotChooseAnswer()) {
              return;
            }
            if (vm.currentGroupBindIndex == vm.question_list.length - 1) {
              vm.nextSubject(vm.currentGroupBindIndex);
            } else {
              vm.currentGroupBindIndex += 1;
              vm.mySwiper.slideTo(vm.currentGroupBindIndex);
            }
          }
          if (event.changedTouches[0].pageX - vm.touch_param.startX > 50) {
            if (vm.currentGroupBindIndex == 0) {
              vm.$toast("已经是第一题");
            } else {
              vm.currentGroupBindIndex -= 1;
              vm.mySwiper.slideTo(vm.currentGroupBindIndex);
            }
          }
        }
      }
    });
  },
  methods: {
    async init() {
      // 判断新旧
      if (this.exercise_type === 2) {
        this.new = false;
      } else {
        this.new = true;
      }
      this.handleCheckHasTested();
    },
    // 查询测评题信息
    handleGetEvaluationInfo() {
      return adaptiveApi
        .getEvaluationInfo({
          product_id: +this.$route.query.product_id,
          exercise_id: +this.$route.query.exercise_id
        })
        .then(res => {
          
          if (res.res_code === 1) {
            this.testInfo = res.msg;
            this.question_total_count = res.msg.question_count;
            document.title = res.msg.exercise_name;
            // 此时区分是请求哪一种测评题，哪一种提交答案，哪一种测评报告
            switch (res.msg.exercise_type) {
              case 1:
                break;

              default:
                break;
            }
          }
        });
    },
    async handleCheckHasTested() {
      await this.handleGetEvaluationInfo();
      this.handleGetNewEvaluationQuestionList();
      this.exam_status = 2;
    },
    // 获取测评题 新
    handleGetNewEvaluationQuestionList() {
      this.$toast({
        type: "html",
         message: "<div style='padding:50px 10px'>自适应匹配中...</div>",
        forbidClick: true
      });
      let params = {
        product_id: +this.$route.query.product_id,
        question_count: this.question_total_count,
        is_first: this.is_first,
        theta: this.theta,
        evaluation_id: this.evaluation_id,
        student_score: this.student_score,
        question_list: this.question_list
      };
      return new Promise((resolve, reject) => {
        studyApi.getNewEvaluationQuestionList(params).then(res => {
          this.$toast.clear();
          if (res.res_code == 1) {
            if (res.msg.object_id) {
              let name = `stageReport`;

              if (res.msg.exercise_type === 6) {
                name = `clozeReport`;
              }

              this.$router.push({
                name: name,
                query: {
                  type: 1,
                  evaluation_user_id: res.msg.object_id,
                  exercise_type: +this.$route.query.exercise_type
                }
              });
              return;
            }
            this.initExam(res.msg);
            this.question_already_get_num++;
            resolve(res.msg);
          }
        });
      });
    },
    // 获取方案
    async getUserSchemeLists() {
      this.exam_status = 2;
      await this.handleGetEvaluationInfo();
      this.getEvaluation();
      // 打开手势指引
      this.showHelp = true;
    },

    // 获取测评题
    /* eslint-disable */
    async getEvaluation() {
      this.$toast.loading({
        message: "加载中...",
        forbidClick: true
      });
      let params = {
        question_count: this.question_total_count,
        is_first: this.is_first,
        theta: this.theta,
        evaluation_id: this.evaluation_id,
        student_score: this.student_score,
        question_list: this.question_list
      };
      return new Promise((resolve, reject) => {
        studyApi.getEvaluationQuestionList(params).then(res => {
          this.$toast.clear();
          if (res.res_code == 1) {
            if (res.msg.object_id) {
              this.$router.push({
                name: "stageReport",
                query: {
                  type: 1,
                  evaluation_user_id: res.msg.object_id,
                  exercise_type: +this.$route.query.exercise_type
                }
              });
              return;
            }
            this.initExam(res.msg);
            this.question_already_get_num++;
            resolve(res.msg);
          }
        });
      });
    },
    // 初始化试题
    initExam(exam) {
      
      let group = this.questionGroup;
      //删除空白页给新数据
      if (group.length > 1 && group[group.length - 1].groupTemplete === 6) {
        group.pop();
      }
      // 初始化试卷结构
      let currentNum = 1;
      for (let item of exam.anwer_question_list) {
        let question = item;
        if (question.group_type == 1) {
          question.num = currentNum;
          currentNum++;
          group.push({
            groupTemplete: 3, // 单题
            question_value: question
          });
        }
      }
      // // 添加空白页
      group.push({
        groupTemplete: 6 //
      });

      this.is_first = 0; //是否首次作答 0,1
      this.questionGroup = group;
      this.theta = exam.theta; //根据结果传入，首次可不填
      this.student_score = exam.student_score; //学生做题，0错 1对，首次可不填
      this.question_list = exam.question_list; //学生做题题号首次可不填
      this.question_total_count = exam.question_count; //学生做题题号首次可不填
    },
    //选中单选确定
    singleSelect: function(e) {
      let currentGroup = this.questionGroup[this.currentGroupBindIndex];
      if (currentGroup.groupTemplete == 3) {
        currentGroup.question_value.options = e.options;
        this.answers_list[this.currentGroupBindIndex] = JSON.stringify([
          e.my_answers[0]
        ]);
        this.question_list[
          this.currentGroupBindIndex
        ] = e.question_id.toString();
        this.student_score[this.currentGroupBindIndex] = JSON.parse(
          currentGroup.question_value.answer
        )[0].includes(e.my_answers[0])
          ? 1
          : 0;
      }
    },
    // 下一题
    async nextSubject(event, _param) {
      //是否已经到全部题的最后一道
      if (this.question_already_get_num == this.question_total_count) {
        this.$toast("已是最后一题");
        return;
      }
      if (this.isNotChooseAnswer()) {
        // this.mySwiper.slidePrev()
        return;
      }
      // 判断当前是否在已请求的最后一题
      if (this.currentGroupBindIndex + 1 < this.question_already_get_num) {
        this.currentGroupBindIndex++;
        this.mySwiper.slideTo(this.currentGroupBindIndex);
        return;
      } else {
        // 请求下一题
        let next;
        next = await this.handleGetNewEvaluationQuestionList();
        this.timeRecord();
        this.currentGroupBindIndex++;
        this.mySwiper.slideNext(this.currentGroupBindIndex);
      }
    },
    timeRecord() {
      this.answer_times.push(this.current_time - this.every_time);
      this.every_time = this.current_time;
    },
    checkTab(status) {
      if (status == 3) {
        // 开启计时器
        let timer = this.timer;
        if (!this.timer) {
          timer = setInterval(() => {
            this.current_time = this.current_time + 1;
          }, 1000);
        }
        this.timer = timer;
      }
      this.exam_status = status;
    },
    getReport() {
      if (this.isNotChooseAnswer()) {
        return;
      }
      this.submitEvaluations();
    },
    submitEvaluations() {
      // 埋点
      let query = this.$route.query
      let time = parseInt(this.current_time / 60) + '分'+ this.current_time % 60 +'秒'
      TDAPP.onEvent(`文章${query.product_id}${this.testInfo.exercise_name}`,"用时",{
        "时间":time
      });

      this.timeRecord();
      this.$toast.loading({
        message: "提交中...",
        forbidClick: true
      });
      let params = {
        type: 1, //类型（1:测评，2:方案题）
        evaluation_id: this.evaluation_id,
        product_id: +this.$route.query.product_id,
        scheme_parent_id: 0,
        theta: this.theta,
        answer_times: this.answer_times,
        answers_list: this.answers_list,
        student_score: this.student_score,
        question_list: this.question_list
      };
      if (this.new) {
        this.handleSubmitNewEvaluation(params);
      } else {
        this.handleSubmitEvaluation(params);
      }
    },
    handleSubmitEvaluation(params) {
      studyApi.submitEvaluation(params).then(res => {
        this.$toast.clear();
        if (res.res_code === 1) {
          let resData = res.msg;
          this.$router.push({
            name: "stageReport",
            query: {
              type: resData.type,
              evaluation_user_id: resData.evaluation_user_id,
              scheme_id: resData.scheme_user_id,
              exercise_type: +this.$route.query.exercise_type
            }
          });
        }
      });
    },
    handleSubmitNewEvaluation(params) {
      studyApi.submitNewEvaluation(params).then(res => {
        this.$toast.clear();
        if (res.res_code === 1) {
          let resData = res.msg;
          let name = `stageReport`;
          if (resData.evaluation_type === 6) {
            name = `clozeReport`;
          }
          this.$router.push({
            name: name,
            query: {
              type: resData.type,
              evaluation_user_id: resData.evaluation_user_id,
              scheme_id: resData.scheme_user_id,
              exercise_type: +this.$route.query.exercise_type
            }
          });
        }
      });
    },
    onChange(index) {
      console.log(index + "out");
      this.currentGroupBindIndex = index;
    },
    closeHelp() {
      this.showHelp = false;
    },
    outSwipeTo(index) {
      this.$refs.swiperOut.swipeTo(index);
    },
    inSwipeTo(index) {
      this.$refs.swiperIn.swipeTo(index);
    },
    // 收否未选择答案
    isNotChooseAnswer() {
      let result =
        this.question_list.length <= this.currentGroupBindIndex ? true : false;
      if (result) {
        this.$toast("请选择答案！");
      }
      return result;
    }
  },
  filters: {
    secondformat(totalSecond) {
      totalSecond = parseInt(totalSecond);
      var minute = parseInt(totalSecond / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      var second = totalSecond % 60;
      if (second.toString().length == 1) {
        second = "0" + second;
      }
      return minute + ":" + second;
    }
  }
};
</script>

<style lang="less" scoped>
.stage_exam_wrapper {
  /* 全局 */
  .eval {
    margin-bottom: 0.2rem !important;
  }
  .fiexd_bottom {
    height: 0.515rem;
    position: fixed;
    bottom: 0;
    width: 100%;
    background: white;
    border-top: 0.01rem solid #f5f5f5;
  }
  .bottom_btn {
    display: block;
    width: 2.5rem;
    height: 0.4rem;
    line-height: 0.4rem;
    background: #f5a623;
    border-radius: 0.04rem;
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #ffffff;
    letter-spacing: 0.005rem;
    text-align: center;
    margin: 0.065rem auto;
  }
  .img_auto {
    overflow: auto;
    height: 100vh;
    padding-bottom: 0.2rem;
  }
  .all_img {
    width: 100%;
  }

  .page_exam_wrap {
    display: flex;
    height: 100vh;
    overflow: hidden;
    flex-direction: column;
  }
  .intros {
    padding-bottom: 0.15rem;
  }

  // 轮播
  .my-swipe .van-swipe-item {
    color: #fff;
    font-size: 20px;
    text-align: center;
    overflow-y: scroll;
    // background-color: #39a9ed;
  }

  .swiper-container-single {
    width: 100vw;
    height: 100vh;
    overflow-y: scroll;
  }

  /** header **/
  .exam_header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 0.15rem;
    height: 0.45rem;
    border-bottom: 1px solid #ebebeb;
    border-top: 1px solid #ebebeb;
    box-sizing: border-box;
  }

  .exam_timer {
    display: flex;
    align-items: center;
  }

  .exam_timer_icon {
    width: 0.18rem;
    height: 0.18rem;
    margin-right: 0.05rem;
  }

  .exam_header_text {
    font-size: 0.16rem;
    color: #8c9095;
    letter-spacing: 0;
    font-weight: lighter;
  }

  .current_question_num {
    font-size: 0.3rem;
    color: #f5a623;
    letter-spacing: 0;
    font-weight: lighter;
  }

  /** body **/
  .exam_body {
    flex: 1;
  }

  .exam_body_content {
    display: flex;
    flex-direction: column;
  }
  /** help **/
  .help {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0 0.25rem;
    position: absolute;
    z-index: 9;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
  }

  .help .tipPng {
    width: 1rem;
    height: 1rem;
  }

  /** footer **/

  .statistics-footer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: fixed;
    z-index: 1;
    left: 0;
    bottom: 0;
    background: #fff;
    width: 100%;
    height: 0.5rem;
    border-top: 1px solid #f5f5f5;
  }

  .statistics-footer-btn {
    border-radius: 0.02rem;
    display: block;
    font-size: 0.15rem;
    width: 2.5rem;
    height: 0.4rem;
    background: #f5a623;
    color: #fff;
    letter-spacing: 0.0054rem;
  }

  .statistics-footer-btn:active {
    opacity: 0.5;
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
  }
  .model_btn .model_btn_left {
    float: left;
    width: 1.2rem;
    height: 0.36rem;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.02rem;
    background: white;
    color: #f5a623;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
  }
  .model_btn .model_btn_right {
    float: right;
    background: #f5a623;
    width: 1.2rem;
    height: 0.36rem;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.02rem;
    color: #ffffff;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
  }

  /* exam-category-wrap */
  .exam-category-wrap {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 0.4rem 0.25rem;
  }

  .exam-title {
    text-align: center;
    font-size: 0.2rem;
    color: #030303;
    letter-spacing: 0;
    line-height: 0.36rem;
  }

  .exam-info {
    margin-top: 0.5rem;
    border-left: 0.02rem solid #f5a623;
    padding-left: 0.15rem;
    font-size: 0.18rem;
    color: #030303;
    letter-spacing: 0;
  }

  .exam-category-container {
    margin-left: 0.17rem;
    margin-top: 0.2rem;
  }

  .exam-category-title {
    font-size: 0.14rem;
    color: #8c9095;
    letter-spacing: 0;
    line-height: 1.5;
    margin-bottom: 0.2rem;
  }

  .exam-category-item {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.1rem;
  }

  .exam-category-item-name {
    font-size: 0.16rem;
    color: #8c9095;
    letter-spacing: 0;
  }

  .exam-category-item-score {
    font-size: 0.16rem;
    color: #8c9095;
    letter-spacing: 0;
  }
}
</style>