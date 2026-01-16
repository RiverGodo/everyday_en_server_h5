<template>
  <div>
    <div class="page_exam_wrap">
      <div class="exam_header">
        <div class="exam_timer">
          <img
            class="exam_timer_icon"
            mode="aspectFill"
            src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/time.png"
          />
          <span class="exam_header_text">{{current_time|secondformat}}</span>
        </div>
        <div v-if="isShowQuestionNum">
          <span class="current_question_num">{{current_question_num}}</span>
          <span class="exam_header_text">/ {{question_total_count}}</span>
        </div>
      </div>
      <div class="swiper-container swiper-container-nomal">
        <div class="swiper-wrapper">
          <div class="swiper-slide" v-for="(group , group_idx) in questionGroup" :key="group_idx">
            <exam-category
              style="height:100%"
              v-if="group.groupTemplete == 1"
              :exam="group.category"
            ></exam-category>
            <exam-tag style="height:calc(100vh - 0.45rem)" v-if="group.groupTemplete == 2" :tag="group.tag_value"></exam-tag>
            <exam-simple-question
              style="height:100%;"
              v-if="group.groupTemplete == 3"
              :question="group.question_value"
              @singleSelectEvent="singleSelect"
              @mulSelectEvent="mulSelect"
              @inputEvent="inputAnswer"
            ></exam-simple-question>
            <exam-multiple-question
              style="height:100%"
              v-if="group.groupTemplete == 4"
              :groupIndex="group_idx"
              :currentGroupIndex="currentGroupIndex"
              :exerciseName="exercise_name"
              :question="group.question_value"
              @currentQuestionNumChanged="currentQuestionNumChanged"
              @moveNext="moveNext"
              @moveLast="moveLast"
              @singleSelectEvent="singleSelect"
              @mulSelectEvent="mulSelect"
              @inputEvent="inputAnswer"
            ></exam-multiple-question>
            <exam-statistics
              style="height:100%"
              v-if="group.groupTemplete == 5"
              :exam="exam_category_mode"
              @submit="submit"
            ></exam-statistics>
          </div>
        </div>
      </div>
      <!-- <van-swipe
        class="exam_body my-swipe"
        ref="swiperOut"
        :show-indicators="false"
        :loop="false"
        indicator-color="white"
        :current="2"
        @change="onChange"
      >
        <van-swipe-item v-for="(group , group_idx) in questionGroup" :key="group_idx">
          <exam-category style="height:100%" v-if="group.groupTemplete == 1" :exam="group.category"></exam-category>
          <exam-tag style="height:100%" v-if="group.groupTemplete == 2" :tag="group.tag_value"></exam-tag>
          <exam-simple-question
            style="height:100%;"
            v-if="group.groupTemplete == 3"
            :question="group.question_value"
            @singleSelectEvent="singleSelect"
            @mulSelectEvent="mulSelect"
            @inputEvent="inputAnswer"
          ></exam-simple-question>
          <exam-multiple-question
            style="height:100%"
            v-if="group.groupTemplete == 4"
            :groupIndex="group_idx"
            :currentGroupIndex="currentGroupIndex"
            :exerciseName="exercise_name"
            :question="group.question_value"
            @currentQuestionNumChanged="currentQuestionNumChanged"
            @moveNext="moveNext"
            @moveLast="moveLast"
            @singleSelectEvent="singleSelect"
            @mulSelectEvent="mulSelect"
            @inputEvent="inputAnswer"
          />
          <exam-statistics
            style="height:100%"
            v-if="group.groupTemplete == 5"
            :exam="exam_category_mode"
            @submit="submit"
          />
        </van-swipe-item>
      </van-swipe>-->
      <div class="help" v-if="showHelp" @click="closeHelp">
        <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/right.png" />
        <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/left.png" />
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from "swiper";
import * as examApi from "@/api/exam.js";
import examCategory from "@/components/exam/examCategory.vue";
import examTag from "@/components/exam/exam-tag.vue";
import examSimpleQuestion from "@/components/exam/examSimpleQuestion.vue";
import examMultipleQuestion from "@/components/exam/examMultipleQuestion.vue";
import examStatistics from "@/components/exam/examStatistics.vue";
export default {
  data() {
    return {
      product_id: 0,
      package_id: 0,
      exercise_id: 0,
      showHelp: true,

      timer: 0,
      current_time: 0,

      isShowQuestionNum: false,
      current_question_num: 0,
      question_total_count: 30,

      questionGroup: [],
      currentGroupIndex: 0,
      currentGroupBindIndex: 0,

      exercise_name: "",
      exam_category_mode: {},
      status: 0, //页面状态  0正常答题 1方案答题
      type: 1, //status不为0时 类型（1:测评，2:方案题）
      object_id: 0, //status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
      user_question_id: 0, //status不为0时
      exercise_type: -1,
      mySwiper:undefined,
      startX:0
    };
  },
  components: {
    examCategory: examCategory,
    examTag: examTag,
    examSimpleQuestion: examSimpleQuestion,
    examMultipleQuestion: examMultipleQuestion,
    examStatistics: examStatistics
  },
  created() {
    // product_id=135&package_id=36&exercise_id=1482
    // product_id=153&package_id=undefined&exercise_id=1495
    // product_id=190&package_id=undefined&exercise_id=1501 // 7 选 5
    // product_id=137&package_id=undefined&exercise_id=1483 // 整套
    // let options = {
    //   product_id: 135,
    //   package_id: 36,
    //   exercise_id: 1482
    // };
    let options = this.$route.query;
    this.product_id = +options.product_id || 0;
    this.package_id = +options.package_id || 0;
    this.exercise_id = +options.exercise_id || 0;
    this.status = +options.status ? 1 : 0;
    this.type = +options.type || 0;
    this.object_id = +options.object_id || 0;
    this.user_question_id = +options.user_question_id || 0;
  },
  mounted() {
    clearInterval(this.timer);
    //页面状态  0正常答题结果 1评测答题结果
    if (this.status) {
      this.current_question_num = 1;
      this.getSchemeQuestionList();
    } else {
      this.getQuestionList();
    }
    let vm = this
    this.mySwiper = new Swiper('.swiper-container-nomal',{
      loop: false,
      observer: true,
      observeParents: true,
      observeSlideChildren: true,
      touchRatio: 0.5,
      on:{
        slideChangeTransitionEnd:function () {
          vm.currentGroupIndex = this.activeIndex
          vm.onChange(this.activeIndex)
          let a = document.documentElement.clientWidth
          vm.mySwiper.setTranslate(-a*this.activeIndex)
        },

      }
    })
  },
  methods: {
    getSchemeQuestionList() {
      let params = {
        type: 2,
        scheme_user_id: this.object_id,
        user_question_id: this.user_question_id
      };
      examApi.getSchemeQuestionList(params).then(res => {
        let resData = res.msg;
        let exams = {};
        resData.map(item => {
          item.type = 2;
        });
        exams.questions = resData;
        exams.question_total_count = resData[0].sub_questions.length;
        // console.log("数量" + exams.question_total_count);
        exams.exercise_name = "测评结果";
        this.initExam(exams);
      });
    },
    getQuestionList() {
      let params = {
        package_id: this.package_id,
        product_id: this.product_id,
        exercise_id: this.exercise_id
      };
      examApi.getQuestionList(params).then(res => {
        this.initExam(res.msg);
      });
    },
    initExam(exam) {
      // 开启计时器

      let timer = setInterval(() => {
        this.current_time = this.current_time + 1;
      }, 1000);

      let group = [];
      let categorys = [];
      if (this.status == 1) {
        //如果是从测评过来默认是有值
        categorys = [
          {
            questions: []
          }
        ];
      }

      let currentNum = 1;

      // 初始化目录
      for (let item of exam.questions) {
        if (item.type == 1) {
          // tag
          let tag = item;
          categorys.push({
            category_id: tag.tag_category_id,
            category_title: tag.tag_title,
            score: tag.tag_score,
            questions: []
          });
        } else if (item.type == 2) {
          // question
          let question = item;
          if (question.sub_questions) {
            for (let sub_question of question.sub_questions) {
              sub_question.num = currentNum;
              currentNum++;
              categorys[categorys.length - 1].questions.push(sub_question);
            }
          } else {
            question.num = currentNum;
            currentNum++;
            categorys[categorys.length - 1].questions.push(question);
          }
        }
      }
      // console.log(categorys);
      let exam_category_mode = {
        exam_title: exam.exercise_name,
        level: exam.level,
        total_score: exam.total_score,
        categorys
      };

      // 初始化试卷基本信息
      let isShowQuestionNum = false;
      this.exercise_type = exam.exercise_type;
      if (exam.exercise_type == 1) {
        // 套题
        isShowQuestionNum = false;
        // 增加套题目录
        group.push({
          groupTemplete: 1, // 目录
          category: exam_category_mode
        });
      } else {
        // 专项
        isShowQuestionNum = false;
      }
      //页面状态  0正常答题结果 1评测答题结果
      if (this.status) {
        isShowQuestionNum = true;
      }
      // 初始化试卷结构
      currentNum = 1;
      for (let item of exam.questions) {
        if (item.type == 1) {
          // tag
          let tag = item;
          group.push({
            groupTemplete: 2, // tag
            tag_value: {
              tag_title: tag.tag_title,
              tag_content: tag.tag_content
            }
          });
        } else if (item.type == 2) {
          // question
          let question = item;
          if (question.group_type == 1) {
            question.num = currentNum;
            currentNum++;
            group.push({
              groupTemplete: 3, // 单题
              question_value: question
            });
          } else if (question.group_type == 2) {
            if (question.content) {
              // 替换组题题目中的序号
              let reg = /<u[^>]*>\s*[0-9]?[0-9]\s*<\/u>/g;
              let arr = question.content.match(reg);
              for (let index in arr) {
                question.content = question.content.replace(
                  arr[index],
                  "<span>__" + (parseInt(index) + currentNum) + "__</span>"
                );
              }

              reg = /<u>[^<]+<\/u>/g;
              arr = question.content.match(reg);
              for (let index in arr) {
                let newstr = arr[index].replace("<u>", "").replace("</u>", "");
                question.content = question.content.replace(
                  arr[index],
                  "<span style='border-bottom:1px solid #333333'>" +
                    newstr +
                    "</span>"
                );
              }
            }

            for (let sub_question of question.sub_questions) {
              sub_question.num = currentNum;
              currentNum++;
            }

            group.push({
              groupTemplete: 4, // 组题
              currentQuestionIndex: 0,
              question_value: question
            });
          }
        }
      }

      // 添加统计页
      group.push({
        groupTemplete: 5 // 统计
      });

      this.timer = timer;
      this.isShowQuestionNum = isShowQuestionNum;
      this.question_total_count = exam.question_total_count;
      this.exercise_name = exam.exercise_name;
      this.questionGroup = group;
      this.exam_category_mode = exam_category_mode;
    },
    // swiper change
    onChange(index) {
      let currentGroup = this.questionGroup[index];

      let isShowQuestionNum = false;
      if (currentGroup.groupTemplete == 3) {
        isShowQuestionNum = true;
        this.current_question_num = currentGroup.question_value.num;
      } else if (currentGroup.groupTemplete == 4) {
        isShowQuestionNum = true;
        this.current_question_num =
          currentGroup.question_value.sub_questions[
            currentGroup.currentQuestionIndex
          ].num;
        // 如果是回退
        if (this.direction == "back") {
          this.direction = "forward";
          let len = currentGroup.question_value.sub_questions.length;
          this.current_question_num =
            currentGroup.question_value.sub_questions[len - 1].num;
        }
      }
      this.isShowQuestionNum = isShowQuestionNum;
      this.currentGroupIndex = index;
    },
    singleSelect(e) {
      let currentGroup = this.questionGroup[this.currentGroupIndex];
      if (currentGroup.groupTemplete == 3) {
        currentGroup.question_value.my_answers = e.my_answers;
        currentGroup.question_value.options = e.options;
      } else {
        currentGroup.question_value.sub_questions.map(question => {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
            question.options = e.options;
          }
        });
      }
      for (let category of this.exam_category_mode.categorys) {
        for (let question of category.questions) {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
            question.options = e.options;
          }
        }
      }
      this.exam_category_mode = Object.assign({}, this.exam_category_mode);
    },
    mulSelect(e) {
      // 取出当前组
      let currentGroup = this.questionGroup[this.currentGroupIndex];

      if (currentGroup.groupTemplete == 3) {
        currentGroup.question_value.my_answers = e.my_answers;
        currentGroup.question_value.options = e.options;
      } else {
        currentGroup.question_value.sub_questions.map(question => {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
            question.options = e.options;
          }
        });
      }

      for (let category of this.exam_category_mode.categorys) {
        for (let question of category.questions) {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
            question.options = e.options;
          }
        }
      }
      this.exam_category_mode = Object.assign({}, this.exam_category_mode);
    },
    inputAnswer(e) {
      // 取出当前组
      let currentGroup = this.questionGroup[this.currentGroupIndex];

      if (currentGroup.groupTemplete == 3) {
        currentGroup.question_value.my_answers = e.my_answers;
      } else {
        currentGroup.question_value.sub_questions.map(question => {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
          }
        });
      }

      for (let category of this.exam_category_mode.categorys) {
        for (let question of category.questions) {
          if (question.question_id == e.question_id) {
            question.my_answers = e.my_answers;
          }
        }
      }
      this.exam_category_mode = Object.assign({}, this.exam_category_mode);
    },
    currentQuestionNumChanged(e) {
      //  console.log(e);
      //  console.log(this.currentGroupIndex);
      // 取出当前组
      let currentGroup = this.questionGroup[this.currentGroupIndex];
     
      // 修改组内当前题目序号
      currentGroup.currentQuestionIndex = e.currentIndex;
      this.questionGroup = this.questionGroup;
      this.current_question_num = e.currentNum;
    },
    moveNext() {
      this.currentGroupIndex += 1;
      // console.log(this.currentGroupIndex)
      // this.$refs.swiperOut.swipeTo(this.currentGroupIndex);
      this.mySwiper.slideTo(this.currentGroupIndex)
    },
    moveLast() {
      if(this.currentGroupIndex>=1){
        this.currentGroupIndex -= 1;
      }
      
      this.direction = "back";
      this.mySwiper.slideTo(this.currentGroupIndex)
    },

    submitAnswers() {
      let answers = [];
      for (let category of this.exam_category_mode.categorys) {
        for (let question of category.questions) {
          let answer = {
            question_id: question.question_id,
            num: question.num,
            answer: question.my_answers,
            parent_id: question.parent_id
          };

          answers.push(answer);
        }
      }
      examApi
        .submitAnswer({
          product_id: this.product_id,
          package_id: this.package_id,
          exercise_id: this.exercise_id,
          total_second: this.current_time,
          answers: answers
        })
        .then(res => {
          this.$router.push({
            name: "examResult",
            query: {
              log_id: res.msg,
              exercise_type: this.exercise_type,
              exercise_id: this.exercise_id,
              schid : this.$route.query.schid,
              schtype: this.$route.query.schtype
            }
          });
          // wx.redirectTo({
          //   url:
          //     "../examResult/examResult?log_id=" +
          //     res +
          //     `&exercise_type=${this.exercise_type}&exercise_id=${this.exercise_id}`
          // });
        });
    },
    submitSchedule() {
      let answers = {
        answer_result: 1,
        user_question_id: this.user_question_id,
        answer: []
      };
      let status = 0;
      for (let category of this.exam_category_mode.categorys) {
        for (let question of category.questions) {
          if (!question.my_answers) {
            status = 1;
            break;
          }
          let result = question.answer.includes(question.my_answers[0]) ? 1 : 0;
          answers.answer_result = result && answers.answer_result;
          answers.answer.push({
            my_answers: question.my_answers,
            question_id: question.question_id,
            answer_time: this.current_time,
            result: result
          });
        }
      }
      if (status == 1) {
        // wx.showToast({
        //   title: "请答完所有题",
        //   icon: "none",
        //   duration: 1000
        // });
        this.$toast("请答完所有题")
        return false;
      }
      answers.answer = JSON.stringify(answers.answer);
      examApi
        .addSchemeQuestionAnswers({
          question_answer_list: [answers]
        })
        .then(res => {
          this.$router.push({
            name: "examResult",
            query: {
              status: 1,
              type: 2,
              object_id: this.object_id,
              user_question_id: this.user_question_id,
              schid : this.$route.query.schid,
            schtype: this.$route.query.schtype
            }
          });
          // wx.redirectTo({
          //   url: `../examResult/examResult?status=1&type=2&object_id=${this.object_id}&user_question_id=${this.user_question_id}`
          // });
        });
    },
    submit() {
      //如果是从测评过来添加方案题答案
      if (this.status == 1) {
        this.submitSchedule();
      } else {
        this.submitAnswers();
      }
    },
    closeHelp() {
      this.showHelp = !this.showHelp;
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
.page_exam_wrap {
  display: flex;
  height: 100vh;
  flex-direction: column;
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

/** swiper **/
.swiper-container-nomal{
  height: calc(~"100vh - 0.45rem");
  width: 100%;
  // overflow-y: scroll;
}
/** help **/
.help {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.25rem;
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
}

.help img {
  width: 1rem;
  height: 1rem;
}
</style>