<template>
  <div style="height:100%;overflow-y:scroll">
    <div class="parent_analysis_container" v-if="parent">
      <div class="body_title" v-if="parent.analysis_trans">全文翻译</div>
      <div class="body_text" v-if="parent.analysis_trans">{{parent.analysis_trans}}</div>

      <div class="body_title">全文解析</div>
      <!-- <video v-if="{{isShowResource && parent.analysis_resource_type == 2}}" class="video" src="{{parent.analysis_resource_url}}"></video> -->
      <div
        class="video"
        v-if="isShowResource && parent.analysis_resource_type == 2"
        @click="playVideo(parent.analysis_resource_url)"
      >
        <img
          mode="aspectFill"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video_cover.jpg"
        />
      </div>
      <audio-simple class="audio" v-if="isShowResource && parent.analysis_resource_type == 1" title="听力音频" :src="parent.analysis_resource_url"></audio-simple>
      <div class="body_text">
        <div class="ql-editor" style="line-height: 2;" v-html="parent.analysis"></div>
        <!-- <rich-text class="ql-editor" style="line-height: 2;" nodes="{{parent.analysis}}"></rich-text> -->
      </div>
    </div>

    <div class="problem">
      <!-- <rich-text class="ql-editor" nodes="{{newTitle}}"></rich-text> -->
      <div class="ql-editor" v-html="newTitle"></div>
    </div>

    <div class="option_container">
      <div data-option="option" v-for="(option,idx) in options" :key="idx" class="option">
        <div v-if="option.state == 1" class="right_option">{{option.index}}</div>
        <div v-if="option.state == 2" class="wrong_option">{{option.index}}</div>
        <div v-if="option.state == 3" class="normal_option">{{option.index}}</div>
        <div v-if="!option.isImg" class="option_content">{{option.option}}</div>
        <img v-if="option.isImg" class="option_img" :src="option.src" />
      </div>
    </div>

    <div class="analysis_container">
      <div class="result_container">
        <span>正确答案是</span>
        <span class="right_text">{{answer_str}}</span>
        <span>你的答案是</span>
        <span v-if="question.answer_state == 1" class="right_text">{{my_answer_str}}</span>
        <span v-if="question.answer_state != 1" class="wrong_text">{{my_answer_str}}</span>
        <span>回答</span>
        <span>{{my_answer_result_str}}。</span>
      </div>

      <div class="body_title" v-if="question.analysis_trans">翻译</div>
      <div class="body_text" v-if="question.analysis_trans">{{question.analysis_trans}}</div>

      <div class="body_title">解析</div>
      <!-- <video v-if="{{isShowResource && question.analysis_resource_type == 2}}" class="video" src="{{question.analysis_resource_url}}"></video> -->
      <div
        class="video"
        v-if="isShowResource && question.analysis_resource_type == 2"
        @click="playVideo(question.analysis_resource_url)"
      >
        <img
          class="video_image"
          mode="aspectFill"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video_cover.jpg"
        />
      </div>
      <audio-simple class="audio" v-if="isShowResource && question.analysis_resource_type == 1" title="听力音频" :src="question.analysis_resource_url"></audio-simple>
      <div class="body_text">
        <!-- <rich-text class="ql-editor" style="line-height: 2;" nodes="{{question.analysis}}"></rich-text> -->
        <div class="ql-editor" style="line-height: 2;" v-html="question.analysis"></div>
      </div>
    </div>
  </div>
</template>

<script>
import audioSimple from "@/components/exam/audioSimple.vue";
export default {
  props: {
    isShowResource: Boolean,
    parent: Object,
    question: Object
  },
  data(){
    return{
        newTitle: '',
    my_answer_str: '',
    answer_str: '',
    my_answer_result_str: '',
    options: []
    }
  },
  components:{
    audioSimple:audioSimple
  },
  methods:{
     playVideo: function (url) {
      this.$emit('playVideo', url)
    }
  },
  watch: {
    question: {
      handler(newVal, oldVal) {
        let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g;
        let arr = newTitle.match(reg);
        for (let index in arr) {
          newTitle = newTitle.replace(arr[index], "<span>____</span>");
        }
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"');
        this.newTitle = newTitle

        if (typeof newVal.options === "string") {
          let answer = JSON.parse(newVal.answer);
          let my_answer = newVal.my_answer;

          let answer_str = "";


          for (let ans of answer) {
            answer_str = answer_str + ans + "，";
          }
          let my_answer_str = "";
          if (my_answer) {
            for (let my_ans of my_answer) {
              my_answer_str = my_answer_str + my_ans + "。";
            }
          } else {
            my_answer_str = "未选择。";
          }

          let my_answer_result_str = "";
          if (newVal.answer_state == 1) {
            my_answer_result_str = "正确";
          } else {
            my_answer_result_str = "错误";
          }

          let options = JSON.parse(newVal.options).map(item => {
            if (item.option.indexOf("<img") > -1) {
              item.isImg = true;
              let srcReg = /src=[\'\"]?([^\'\"]*)[\'\"]?/i;
              let src = item.option.match(srcReg);
              item.src = src[0].substring(5, src[0].length - 1);
            }

            let isRight = answer.find(item2 => {
              return item2 == item.index;
            });
            let isMine = false;
            if (my_answer) {
              isMine = my_answer.find(item3 => {
                return item3 == item.index;
              });
            }
            if (isRight) {
              item.state = 1;
            } else if (isMine) {
              item.state = 2;
            } else {
              item.state = 3;
            }

            return item;
          });
          this.options = options
          this.my_answer_str = my_answer_str
          this.answer_str = answer_str
          this.my_answer_result_str = my_answer_result_str
        } else {
          this.options = newVal.options
        }
      },
      immediate:true
    }
  }
};
</script>

<style lang="less" scoped>
.ql-editor .image {
  width: 100%;
}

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

.video_image {
  width: 3.45rem;
  height: 1.94rem;
}

.option_container {
  padding-left: 0.15rem;
  padding-right: 0.15rem;
}

.option {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: row;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
  margin-bottom: 0.2rem;
}

.normal_option {
  margin-right: 0.15rem;
  border: 0.02rem solid #f5a623;
  width: 0.4rem;
  height: 0.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 0.18rem;
  color: #f5a623;
  letter-spacing: 0;
}

.right_option {
  margin-right: 0.15rem;
  border: 0.02rem solid #15cc6a;
  width: 0.4rem;
  height: 0.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 0.18rem;
  color: #fff;
  letter-spacing: 0;
  background: #15cc6a;
}

.wrong_option {
  margin-right: 0.15rem;
  border: 0.02rem solid #f16b31;
  width: 0.4rem;
  height: 0.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 0.18rem;
  color: #fff;
  letter-spacing: 0;
  background: #f16b31;
}

.analysis_container {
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
  margin-top: 0.2rem;
  margin-bottom: 0.1rem;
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

.parent_analysis_container {
  border-bottom: 1px solid #eee;
  padding-bottom: 0.2rem;
}

.option_content {
  flex: 1;
  /* word-break: break-all; */
}

.option_img {
  width: 1rem;
  height: 1rem;
}
</style>