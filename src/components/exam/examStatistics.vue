<template>
  <div>
    <div class="exam_statistics_wrap">
      <div
        class="category_item"
        v-for="(category,category_id) in cur_exam.categorys"
        :key="category_id"
      >
        <div class="category_name">{{category.category_title}}</div>
        <div class="question_container">
          <div v-for="(question,idx) in category.questions" :key="idx">
            <div
              v-if="question.sub_objective == 1 && question.my_answers"
              class="question_item question_item_done"
              :style="`${(idx+1)%5 == 0?'margin-right:0px;':'margin-right: 0.3625rem;'}`"
            >
              <div class="question_item_index_done">{{question.num}}</div>
            </div>
            <div
              v-if="question.sub_objective == 1 && !question.my_answers"
              class="question_item question_item_index_done"
              :style="`${(idx+1)%5 == 0?'margin-right:0px;':'margin-right: 0.3625rem;'}`"
            >
              <div class="question_item_index">{{question.num}}</div>
            </div>
            <div
              v-if="question.sub_objective != 1 && question.my_answers"
              class="question_item question_item_done"
              :style="`${(idx+1)%5 == 0?'margin-right:0px;':'margin-right: 0.3625rem;'}`"
            >
              <div class="question_item_index_done">{{question.num}}</div>
            </div>
            <div
              v-if="question.sub_objective != 1 && !question.my_answers"
              class="question_item"
              :style="`${(idx+1)%5 == 0?'margin-right:0px;':'margin-right: 0.3625rem;'}`"
            >
              <div class="question_item_index">{{question.num}}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="statistics-footer">
      <button class="statistics-footer-btn" @click="submitTap">交卷并查看结果</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ["exam"],
  data(){
    return {
      cur_exam:{}
    }
  },
  methods: {
    submitTap: function() {
      this.$emit("submit");
    }
  },
  watch:{
    'exam':{
      handler(newVal,oldVal){
        console.log(newVal)
        this.cur_exam = newVal
      },
      immediate:true,
      deep:true
    }
  }
};
</script>

<style lang="less" scoped>
.exam_statistics_wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 0.2rem 0.15rem;
  height: calc(~"100vh - 1.1rem");
  overflow-y: scroll;
}

.category_item {
  margin-bottom: 0.3rem;
}

.category_name {
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0.005rem;
}

.question_container {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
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
  border: 1px  solid #d9d9d9;
}

.question_item_index {
  font-size: 0.17rem;
  color: #f5a623;
  letter-spacing: 0.005rem;
}

.question_item_subjective {
}

.question_item_index_subjective {
  color: #8c9095;
}

.question_item_done {
  border: 1px  solid #f5a623;
  background-color: #f5a623;
}

.question_item_index_done {
  color: #fff;
}

/** footer **/

.statistics-footer {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  bottom: 0;
  background: #fff;
  width: 100%;
  height: 0.5rem;
  border-top: 1px solid #f5f5f5;
}

.statistics-footer-btn {
  display: block;
  font-size: 0.15rem;
  width: 2.5rem;
  height: 0.4rem;
  border-radius: 0.02rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
}

.statistics-footer-btn:active {
  opacity: 0.5;
}
</style>