<template>
<div>
  <div class='parent_analysis_container' v-if="parent">
    <div class="body_title" v-if="parent.analysis_trans">全文翻译</div>
    <div class='body_text' v-if="parent.analysis_trans">{{parent.analysis_trans}}</div>

    <div class="body_title">全文解析</div>
    <!-- <video v-if="{{isShowResource && parent.analysis_resource_type == 2}}" class="video" src="{{parent.analysis_resource_url}}"></video> -->
    <div class="video" v-if="isShowResource && parent.analysis_resource_type == 2" @click='playVideo(parent.analysis_resource_url)'>
      <img class='video_image' src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video_cover.jpg">
    </div>
    <audio-simple class="audio" v-if="isShowResource && parent.analysis_resource_type == 1" title="听力音频" :src="parent.analysis_resource_url"></audio-simple>
    <div class="body_text">
      <!-- <rich-text class="ql-editor" style="line-height: 2;" nodes="{{parent.analysis}}"></rich-text> -->
      <div class="ql-editor" style="line-height: 2;" v-html="parent.analysis"></div>
    </div>
  </div>

  <div class="problem">
    <!-- <rich-text class="ql-editor" nodes="{{newTitle}}"></rich-text> -->
    <div class="ql-editor" v-html="newTitle"></div>
  </div>

  <div class='analysis_container'>
    <div class="result_container">
      <text>正确答案是</text>
      <text class='right_text'>{{answer_str}}</text>
      <text v-if="question.sub_objective != 1">你的答案是</text>
      <text v-if="question.answer_state == 1 && question.sub_objective != 1" class="right_text">{{my_answer_str}}</text>
      <text v-if="question.answer_state != 1 && question.sub_objective != 1" class="wrong_text">{{my_answer_str}}</text>
      <text v-if="question.sub_objective != 1">回答</text>
      <text v-if="question.sub_objective != 1">{{my_answer_result_str}}。</text>
    </div>

    <div class="body_title" v-if="question.analysis_trans">翻译</div>
    <div class='body_text' v-if="question.analysis_trans">{{question.analysis_trans}}</div>

    <div class="body_title">解析</div>
    <!-- <video v-if="{{isShowResource && question.analysis_resource_type == 2}}" class="video" src="{{question.analysis_resource_url}}"></video> -->
    <div class="video" v-if="isShowResource && question.analysis_resource_type == 2"  @click='playVideo(question.analysis_resource_url)'>
      <img class='video_image' src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video_cover.jpg">
    </div>
    <audio-simple v-if="isShowResource && question.analysis_resource_type == 1" title="听力音频" :src="question.analysis_resource_url"></audio-simple>
    <div class="body_text">
      <!-- <rich-text class="ql-editor" style="line-height: 2;" nodes="{{question.analysis}}"></rich-text> -->
      <div class="ql-editor" style="line-height: 2;" v-html="question.analysis"></div>
    </div>
  </div>
</div>
</template>

<script>
export default {
  name:"analysisFillingBlank",
  props:{
    isShowResource: Boolean,
    parent: Object,
    question:Object
  },
  data(){
    return {
    newTitle: '',
    my_answer_str: '',
    answer_str: '',
    my_answer_result_str: '',
  }
  },
   methods: {
    playVideo: function (src) {
      this.$emit('playVideo', src)
    }
  },
  watch:{
    question:{
      handler:function (newVal, oldVal) {
        let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g
        let arr = newTitle.match(reg);
        for (let index in arr) {
          newTitle = newTitle.replace(arr[index], "<span>____</span>")
        }
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"')
        this.newTitle = newTitle

        let answer = newVal.answer;
        let my_answer = newVal.my_answer;

        let answer_str = answer;

        let my_answer_str = newVal.my_answer;
        if (my_answer_str) {
        } else {
          my_answer_str = "未选择。"
        }

        let my_answer_result_str = "";
        if (newVal.answer_state == 1) {
          my_answer_result_str = "正确"
        } else {
          my_answer_result_str = "错误"
        }
        this.my_answer_str = my_answer_str
        this.answer_str = answer_str
        this.my_answer_result_str = my_answer_result_str
      },
      immediate:true
    }
  }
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

.video {
  margin-left: 0.15rem;
  margin-right: 0.15rem;
  width: 3.45rem;
  height: 1.94rem;
  background: #030303;
  overflow: hidden;
}

.analysis_container{
   border-top: 1px solid #eee;
  padding: 0.2rem 0rem;
}

.result_container {
  margin-left: 0.15rem;
  margin-right: 0.15rem;
  display: flex;
  flex-direction: row;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
}

.right_text {
  font-size: 0.14rem;
  color: #15cc6a;
  letter-spacing: 0;
}

.wrong_text {
  font-size: 0.14rem;
  color: #f16b31;
  letter-spacing: 0;
}

.body_title {
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0;
  margin-top:0.2rem;
  margin-bottom:0.1rem;
  margin-left: 0.15rem;
  margin-right: 0.15rem;
}

.body_text {
  margin-left: 0.15rem;
  margin-right: 0.15rem;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
}

.parent_analysis_container{
  border-bottom: 1px solid #eee;
  padding-bottom: 0.2rem;
}
</style>