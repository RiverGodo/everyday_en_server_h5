<template>
  <div>
    <div class="wrong_detail_wrap">
      <div class="exam_header" v-if="question.group_type == 2">
        <p class="exam_header_p">{{ current_category_name }}</p>
        <div v-if="isShowQuestionNum != 1">
          <span class="current_question_num">{{ current_question_num }}</span>
          <span class="exam_header_p">/ {{ question_total_count }}</span>
        </div>
      </div>

      <div style="flex: 1;overflow: hidden;">
        <analysis-simple-question
          style="height:100%"
          v-if="question.group_type == 1"
          :question="question"
          groupIndex="0"
          currentGroupIndex="0"
        />
        <analysis-multiple-question
          style="height:100%"
          v-if="question.group_type == 2"
          groupIndex="0"
          currentGroupIndex="0"
          exerciseName="解析"
          :question="question"
          bindcurrentQuestionNumChanged="currentQuestionNumChanged"
          bindmoveNext="moveNext"
          bindmoveLast="moveLast"
        />
      </div>
    </div>
  </div>
</template>

<script>
import * as examApi from "@/api/exam.js";
import analysisSimpleQuestion from "@/components/exam/analyse/analysisSimpleQuestion.vue";
import analysisMultipleQuestion from "@/components/exam/analyse/analysisMultipleQuestion.vue";
export default {
  name: "wrongDetail",
  data() {
    return {
      question: {},
      current_category_name: "",
      current_question_num: 0,
      question_total_count: 0,
      question_id: 0,
      isShowQuestionNum:1
    };
  },
  mounted() {
    this.question_id = this.$route.query.question_id;
    examApi.getQuestionDetail({ question_id: this.question_id }).then(res => {
      res.currentQuestionIndex = 0;
      this.question = res.msg;
      if (res.msg.group_type == 2) {
        (this.current_category_name = res.msg.sub_questions[0].category_name),
          (this.current_question_num = res.msg.sub_questions[0].num),
          (this.question_total_count = res.msg.sub_questions.length);
      }
    });
  },
  components: {
    analysisSimpleQuestion: analysisSimpleQuestion,
    analysisMultipleQuestion: analysisMultipleQuestion
  }
};
</script>

<style lang="less" scoped>

.wrong_detail_wrap {
  display: flex;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;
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

/deep/ .multiple-question-wrap{
        overflow: hidden;
}

</style>
