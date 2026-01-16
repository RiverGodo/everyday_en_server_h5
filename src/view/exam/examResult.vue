<template>
  <div>
    <div class="exam_result_wrap">
      <!-- 产品需求，隐藏此部分相关 -->
      <!-- <div class="exam_result_score_content" v-if="{{status===0}}">
    <div class="exam_result_score" v-if="{{exercise_type == 1}}">
      <text class="exam_result_text">得</text>
      <text class="exam_result_score_text">{{my_total_score}}</text>
      <text class="exam_result_text">分</text>
    </div>
    <div class="exam_result_score" v-if="{{exercise_type != 1}}">
      <text class="exam_result_text">正确率</text>
      <text class="exam_result_score_text">{{NC.fixed(right_percent * 100)}}</text>
      <text class="exam_result_text">%</text>
    </div>
    <div class="exam_result_info_content">
      <text class="exam_result_info_text">用时{{DTC.secondformat(total_second)}} | 难度{{level}}</text>
    </div>
      </div>-->
      <div class="exam_result_header">答题卡</div>
      <div class="exam_result_body">
        <div class="category_item" v-for="(category,category_id) in categorys" :key="category_id">
          <div class="category_name">{{category.category_title}}</div>
          <div class="question_container">
            <div v-for="(question,idx) in category.questions" :key="idx">
              <div
                v-if="question.answer_state == 4 && idx==0"
                class="subjective_tip"
                :style="`${(idx+1)%5 == 0?'margin-right:0rem;':'margin-right: 0.3625rem;'}`"
              >
                <!-- <div class='question_item_index  question_item_index_subjective'>{{question.num}}</div> -->
                该题为主观题，系统无法判断对错，请点击下方查看解析按钮，查看详情。
              </div>
              <div
                v-if="question.answer_state == 1"
                class="question_item question_item_right"
                :style="`${(idx+1)%5 == 0?'margin-right:0rem;':'margin-right: 0.3625rem;'}`"
              >
                <div class="question_item_index question_item_index_right">{{question.num}}</div>
              </div>
              <div
                v-if="question.answer_state == 2"
                class="question_item question_item_fail"
                :style="`${(idx+1)%5 == 0?'margin-right:0rem;':'margin-right: 0.3625rem;'}`"
              >
                <div class="question_item_index question_item_index_fail">{{question.num}}</div>
              </div>
              <div
                v-if="question.answer_state == 3"
                class="question_item"
                :style="`${(idx+1)%5 == 0?'margin-right:0rem;':'margin-right: 0.3625rem;'}`"
              >
                <div class="question_item_index">{{question.num}}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="exam_result_footer" v-if="exercise_type==3">
      <button class="exam_result_footer_btn_small" @click="analysisTap">查看解析</button>
      <button class="exam_result_footer_btn_small" @click="resultTap">测试报告</button>
    </div>
    <div class="exam_result_footer" v-else>
      <button class="exam_result_footer_btn" @click="analysisTap">查看解析</button>
    </div>
  </div>
</template>

<script>
import * as examApi from "@/api/exam.js";
export default {
  name: "examResult",
  data() {
    return {
      log_id: 0,
      status: 0, //页面状态  0正常答题结果 1评测答题结果
      type: 1, //status不为0时 类型（1:测评，2:方案题）
      object_id: 0, //status不为0时 用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
      user_question_id: 0, //type 为2时的题id
      exercise_type: -1, // 练习类型
      categorys: {}
    };
  },
  activated() {
    this.init();
  },
  mounted() {
    if (window.history && window.history.pushState) {
      history.pushState(null, null, document.URL);
      window.addEventListener("popstate", this.goBack, false);
    }
  },
  methods: {
    init() {
      let options = this.$route.query;
      this.log_id = options.log_id || 0;
      this.type = Number(options.type) || 0;
      this.object_id = Number(options.object_id) || 0;
      this.status = Number(options.status) ? 1 : 0;
      this.user_question_id = Number(options.user_question_id) || 0;
      this.exercise_type = Number(options.exercise_type);
      this.exercise_id = Number(options.exercise_id);
      if (this.status) {
        this.getUserEvaluationAnswers();
      } else {
        this.getExerciseAnswerResult();
      }
    },
    getExerciseAnswerResult() {
      examApi
        .getExerciseAnswerResult({
          log_id: this.log_id
        })
        .then(res => {
          let categorys = [];
          for (let item of res.msg.simple_result) {
            if (item.type == 1) {
              // tag
              let tag = item;
              categorys.push({
                category_id: tag.tag_category_id,
                category_title: tag.tag_title,
                questions: []
              });
            } else {
              let question = item;
              categorys[categorys.length - 1].questions.push(question);
            }
          }
          res.msg.categorys = categorys;
          this.categorys = categorys;
          // this.setData({
          //   ...res
          // });
        });
    },
    getUserEvaluationAnswers() {
      let jsonEval = {
        type: this.type,
        object_id: this.object_id
      };
      if (this.type === 2) {
        jsonEval.user_question_id = this.user_question_id;
      }
      examApi.getUserEvaluationAnswers(jsonEval).then(res => {
        let categorys = [];
        let questions = [];
        let resData = res.msg;
        resData.map((item, index) => {
          let status = 0;

          if (item.group_type == 2) {
            item.answer_result = [];
            item.my_answer.map((item, index) => {
              let status = 0;
              switch (item.result) {
                case 1:
                  status = 1;
                  break;
                case 0:
                  status = 2;
                  break;
                case 2:
                  status = 3;
                  break;
              }
              questions.push({
                num: index + 1,
                answer_state: status
              });
            });
          } else {
            switch (item.answer_result) {
              case 1:
                status = 1;
                break;
              case 0:
                status = 2;
                break;
              case 2:
                status = 3;
                break;
            }
            questions.push({
              num: index + 1,
              answer_state: status
            });
          }
        });
        categorys.push({
          questions: questions
        });
        this.categorys = categorys;
        // this.setData({
        //   ...res,
        //   categorys
        // });
      });
    },
    analysisTap() {
      if (this.status === 0) {
        this.$router.push({
          name: "examAnalysis",
          query: {
            log_id: this.log_id
          }
        });
      } else {
        let query = {
          log_id: this.log_id,
          status: 1,
          type: this.type,
          object_id: this.object_id
        };
        //方案中的题添加某题id
        if (this.user_question_id) {
          query.user_question_id = this.user_question_id;
        }
        this.$router.push({
          name: "examAnalysis",
          query: query
        });
      }
    },
    resultTap() {
      let query = {
        exercise_id: this.exercise_id,
        log_id: this.log_id
      };
      this.$router.push({
        name: "presentation",
        query: query
      });
    },
    goBack(){
      let query = this.$route.query
      if(query.schtype&&query.schid){
        this.$router.push({
          name:"studyStage",
          query:{
            schtype:query.schtype,
            schid:query.schid,
          }
        })
      }
    }
  }
};
</script>

<style lang="less" scoped>
/* header  */

.exam_result_wrap {
  background: #fff;
  padding-bottom: 0.2rem;
}

/* score  */

.exam_result_score_content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 0.4rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #eee;
  border-top: 1px solid #eee;
}

.exam_result_score {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.exam_result_score_text {
  font-size: 0.48rem;
  color: #f5a623;
  margin: 0 0.1rem;
}

.exam_result_text {
  font-size: 0.13rem;
  color: #030303;
}

.exam_result_info_content {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 0.15rem;
}

.exam_result_info_text {
  font-size: 0.12rem;
  color: #8c9095;
  letter-spacing: 0.004rem;
}

/** 分割 **/

.exam_result_header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 0.15rem;
  height: 0.36rem;
  background: #eee;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0.01rem;
}

/** body **/

.exam_result_body {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 0.2rem 0.15rem;
}

.category_item {
  margin-bottom: 0.3rem;
}

.category_name {
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.005rem;
}

.question_container {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.question_item {
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  margin-top: 0.2rem;
  margin-right: 0.3625rem;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  border: 1px solid #d9d9d9;
}

.question_item_index {
  font-size: 0.17rem;
  color: #f5a623;
  letter-spacing: 0.005rem;
}

.question_item_subjective {
}
.subjective_tip {
  padding-top: 0.05rem;
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.005rem;
}
.question_item_index_subjective {
  color: #8c9095;
}

.question_item_right {
  border: 1px solid #15cc6a;
  background-color: #15cc6a;
}

.question_item_index_right {
  color: #fff;
}

.question_item_fail {
  border: 1px solid #f16b31;
  background-color: #f16b31;
}

.question_item_index_fail {
  color: #fff;
}

/** footer **/

.exam_result_footer {
  display: flex;
  flex-direction: colum÷n;
  justify-content: center;
  align-items: center;
  position: fixed;
  left: 0;
  bottom: 0;
  background: #fff;
  width: 100%;
  height: 0.5rem;
  border-top: 1px solid #f5f5f5;
}

.exam_result_footer_btn {
  font-size: 0.15rem;
  width: 2.5rem;
  height: 0.4rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
}
.exam_result_footer_btn_small {
  font-size: 0.15rem;
  width: 1.25rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
}
.exam_result_footer_btn:active {
  opacity: 0.5;
}
</style>