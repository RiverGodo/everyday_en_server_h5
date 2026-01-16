<template>
  <div class="page_exam_wrap">
    <div class="exam_header">
      <span class="exam_header_text">{{current_category_name}}</span>
      <div v-if="isShowQuestionNum != 0">
        <span class="current_question_num">{{current_question_num}}</span>
        <span class="exam_header_text">/ {{question_total_count}}</span>
      </div>
    </div>
    <van-swipe
      class="exam_body my-swipe"
      ref="swiperOut"
      :show-indicators="false"
      :loop="false"
      indicator-color="white"
      :current="currentGroupBindIndex"
      @change="currentGroupChange"
    >
      <van-swipe-item v-for="(group , group_idx) in questionGroup" :key="group_idx">
        <analysis-simple-question
          style="height:100%"
          v-if="group.groupTemplete == 3"
          :question="group.question_value"
          :groupIndex="group_idx"
          :currentGroupIndex="currentGroupIndex"
          :isShowResource="true"
          @playVideo="playVideo"
        ></analysis-simple-question>
        <analysis-multiple-question
          style="height:100%"
          v-if="group.groupTemplete == 4"
          :groupIndex="group_idx"
          :currentGroupIndex="currentGroupIndex"
          :exerciseName="exercise_name"
          :question="group.question_value"
          @currentQuestionNumChanged="currentQuestionNumChanged"
          @moveNext="moveNext"
          @moveLast="moveLast"
          @playVideo="playVideo"
        ></analysis-multiple-question>
      </van-swipe-item>
    </van-swipe>

    <div class="video_popup" v-if="isShowVideo">
      <div class="empty_wrap" bindtap="closePlayVideo"></div>
      <video class="video" :src="video_src" :autoplay="true"></video>
    </div>
  </div>
</template>

<script>
import * as examApi from "@/api/exam.js";
import analysisSimpleQuestion from "@/components/exam/analyse/analysisSimpleQuestion.vue";
import analysisMultipleQuestion from "@/components/exam/analyse/analysisMultipleQuestion.vue";
export default {
  name: "examAnalysis",
  data() {
    return {
      autoplay: false,
      exercise_id: 0,

      isShowQuestionNum: 0,
      current_question_num: 1,
      current_category_name: "",
      question_total_count: 30,

      questionGroup: [],
      currentGroupIndex: 0,
      currentGroupBindIndex: 0,

      exercise_name: "",
      video_src: "",
      isShowVideo: false,
      status: 0, //页面状态  0正常答题解析 1评测答题解析
      type: 1, //status不为0时 类型（1:测评，2:方案题）
      object_id: 0, //status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
      user_question_id: 0 //type 为2时的题id
    };
  },
  components: {
    analysisSimpleQuestion: analysisSimpleQuestion,
    analysisMultipleQuestion: analysisMultipleQuestion
  },
  created() {
    let options = this.$route.query;
    this.log_id = options.log_id;
    this.status = Number(options.status) ? 1 : 0;
    this.type = Number(options.type) || 0;
    this.object_id = Number(options.object_id) || 0;
    this.user_question_id = Number(options.user_question_id) || 0;
  },
  mounted() {
    if (this.status) {
      this.current_question_num = 1;
      this.getUserEvaluationAnswers();
    } else {
      this.getExerciseAnswerResult();
    }
  },
  methods: {
    getExerciseAnswerResult() {
      examApi
        .getExerciseAnswerResult({
          log_id: this.log_id
        })
        .then(res => {
          this.initExam(res.msg);
        })
        .catch(e => {});
    },
    getUserEvaluationAnswers() {
      let jsonEval = {
        type: this.type,
        object_id: this.object_id
      };
      if (this.type === 2) {
        jsonEval.user_question_id = this.user_question_id;
      }
      examApi.getUserEvaluationAnswers(jsonEval).then(resData => {
        let res = resData.msg;
        let exams = {};
        //把我的答案放到sub_questions中
        res.map(item => {
          item.type = 2;
          item.answer = item.answer.replace(/<[^>]+>/g, "");
          if (item.sub_questions && item.sub_questions.length > 0) {
            item.sub_questions.map((e, index) => {
              e.my_answer = res[0].my_answer[index]
                ? res[0].my_answer[index].my_answers
                : [];
              e.answer_state = res[0].my_answer[index]
                ? e.answer.includes(res[0].my_answer[index].my_answers[0])
                  ? 1
                  : 0
                : 0;
            });
          }
          //单选题是否回答正确
          if (item.group_type === 1) {
            item.answer_state =
              item.answer === JSON.stringify(item.my_answer) ? 1 : 0;
          }
        });
        exams.questions = res;

        //group_type===2 只针对于方案中的单道提有效
        if (res[0].group_type === 2) {
          exams.question_total_count = res[0].my_answer.length;
        } else {
          exams.question_total_count = res.length;
        }
        exams.exercise_name = "测评结果";
        this.initExam(exams);
      });
    },
    initExam(exam) {
      let group = [];
      let isShowQuestionNum = true;

      // 初始化试卷结构
      let currentNum = 1;
      for (let item of exam.questions) {
        if (item.type == 2) {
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
            // // 替换组题题目中的序号
            // let reg = /<u[^>]+>[^<]+<\/u>/g
            // let arr = question.content.match(reg);
            // for (let index in arr) {
            //   question.content = question.content.replace(arr[index], "<span>__" + (parseInt(index) + currentNum) + "__</span>")
            // }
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
      this.isShowQuestionNum = isShowQuestionNum;
      this.question_total_count = exam.question_total_count;
      this.exercise_name = exam.exercise_name;
      this.questionGroup = group;
      console.log( this.questionGroup);
      
      // this.current_question_num = group[0].question_value.num;
      this.current_category_name = group[0].question_value.category_name;
    },
    currentGroupChange(current) {
      let currentGroup = this.questionGroup[current];
      let isShowQuestionNum = false;
      if (currentGroup.groupTemplete == 3) {
        isShowQuestionNum = true;
        this.current_question_num = currentGroup.question_value.num;
        this.current_category_name = currentGroup.question_value.category_name;
      } else if (currentGroup.groupTemplete == 4) {
        isShowQuestionNum = true;
        this.current_question_num =
          currentGroup.question_value.sub_questions[
            currentGroup.currentQuestionIndex
          ].num;
        // 如果是回退
        if(this.direction == 'back'){
          this.direction = 'forward'
          let len = currentGroup.question_value.sub_questions.length
          this.current_question_num =
          currentGroup.question_value.sub_questions[len - 1].num
        }
        
        this.current_category_name =
          currentGroup.question_value.sub_questions[
            currentGroup.currentQuestionIndex
          ].category_name;
      }
      this.isShowQuestionNum = isShowQuestionNum;
      this.currentGroupIndex = current;
    },
    currentQuestionNumChanged(e) {
      this.current_question_num = e.currentNum;
    },
    moveNext() {
      this.currentGroupIndex += 1
      this.$refs.swiperOut.swipeTo(this.currentGroupIndex)
    },
    moveLast() {
      this.currentGroupIndex -= 1
      this.direction = 'back'
      this.$refs.swiperOut.swipeTo(this.currentGroupIndex) 
    },
    playVideo() {}
  }
};
</script>

<style lang="less" scoped>
.video_popup {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
}

.empty_wrap {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.video {
  width: 3.75rem;
  height: 2.11rem;
}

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
/** help **/
.help {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.25rem;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
}

.help image {
  width: 1rem;
  height: 1rem;
}
</style>