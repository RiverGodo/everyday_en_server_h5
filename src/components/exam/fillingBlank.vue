<template>
  <div>
  <div class="problem">
    <!-- <rich-text class="ql-editor" nodes="{{newTitle}}"></rich-text> -->
    <div class="ql-editor" v-html="newTitle"></div>
  </div>

  <div class="input_container">
    <input class="input" v-model="answer" @input="handleInput" placeholder="请输入答案" />
  </div>
</div>
</template>

<script>
export default {
  props:["question"],
  data(){
    return{
      newTitle:"",
      answer:""
    }
  },
  methods: {
    handleInput: function (e) {
      var eventDetail = {
        my_answers: this.answer,
        question_id: this.question.question_id
      }

      this.$emit('inputEvent', eventDetail)
    }
  },
  watch: {
    question: {
      handler(newVal, oldVal) {
         let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g
        let arr = newTitle.match(reg);
        for (let index in arr) {
          newTitle = newTitle.replace(arr[index], "<span>____</span>")
        }
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"')
        this.newTitle = newTitle
      },
      immediate: true
  }}
}
</script>

<style lang="less" scoped>
.problem {
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.25rem;
  padding: 0.15rem;
}

.input_container {
  width: 90%;
  margin: 0.1rem auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: row;
  border-bottom: 1px solid #d9d9d9;
  padding-bottom: 0.1rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
}

.input {
  width: 100%;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
}
</style>