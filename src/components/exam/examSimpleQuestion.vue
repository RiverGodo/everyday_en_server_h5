<template>
  <div>
    <div class="tag_title" v-if="question.tag_title">
      <span>{{question.tag_title}}</span>
    </div>
    <single-selection v-if="question.question_type == 1" :question="question" @singleSelectEvent="singleSelect" />
    <multiple-selection v-if="question.question_type == 2" :question="question" @mulSelectEvent="mulSelect" />
    <filling-blank v-if="question.question_type == 3" :question="question" @inputEvent="inputAnswer" />
  </div>
</template>

<script>
import singleSelection from "@/components/exam/singleSelection.vue";
import multipleSelection from "@/components/exam/multipleSelection.vue";
import fillingBlank from "@/components/exam/fillingBlank.vue";
export default {
  props:["question"],
  components:{
    "singleSelection":singleSelection,
    "multipleSelection":multipleSelection,
    "fillingBlank":fillingBlank
  },
  methods:{
    singleSelect: function (e) {
      this.$emit('singleSelectEvent', e)
    },
    mulSelect: function (e) {
      this.$emit('mulSelectEvent', e)
    },
    inputAnswer: function (e) {
      this.$emit('inputEvent', e)
    },
  },
  mounted(){
    // console.log(this.question)
  }
};
</script>

<style lang="less" scoped>
.simple-question-wrap {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #fff;
}

.tag_title{
  margin-top: 0.1rem;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  box-sizing: border-box;
}
</style>