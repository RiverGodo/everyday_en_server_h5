<template>
  <div class="multiple-question-wrap">
    <div class="article_scroll" :style="`height:50vh;overflow-y:scroll;`">
      <div class="tag_title" v-if="question.tag_title">
        <span>{{question.tag_title}}</span>
      </div>
      <audio-simple
        v-if="isShowResource && hasResource"
        :title="exerciseName"
        :src="question.question_resource_url"
      />
      <div v-else style="margin:30px 20px;height:100%;">
        <!-- <rich-text class="article_text ql-editor" v-if="{{hasContent}}" nodes="{{newTitle}}"></rich-text> -->
        <div class="article_text ql-editor" v-if="hasContent" v-html="newTitle"></div>
      </div>
    </div>
    <div :class="`swiper-container swiper-container${groupIndex}`" style="height:50vh">
      <div class="swiper-wrapper">
        <div
          class="swiper-slide"
          v-for="(sub_question , sub_question_idx) in question.sub_questions"
          :key="sub_question_idx"
        >
          <exam-simple-question
            style="height:100%"
            :question="sub_question"
            @singleSelectEvent="singleSelect"
            @mulSelectEvent="mulSelect"
            @inputEvent="inputAnswer"
          ></exam-simple-question>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from "swiper";
import examSimpleQuestion from "@/components/exam/examSimpleQuestion.vue";
import audioSimple from "@/components/exam/audioSimple.vue";
export default {
  props: ["exerciseName", "currentGroupIndex", "groupIndex", "question"],
  data() {
    return {
      newTitle: "",
      hasResource: false,
      isShowResource: false,
      hasContent: false,
      articleScrollHeight: 0,
      touchnow:false,
      mySwiper:undefined
    };
  },
  components: {
    examSimpleQuestion: examSimpleQuestion,
    audioSimple: audioSimple
  },
  mounted() {
    let vm = this;
    this.mySwiper = new Swiper(`.swiper-container${this.groupIndex}`, {
      loop: false,
      // 如果需要滚动条
      scrollbar: ".swiper-scrollbar",
      on: {
        slideChangeTransitionEnd: function() {
          vm.currentQuestionChange(this.activeIndex);
        },
        touchStart: function(event) {
          vm.mySwiper.autoplay.stop();
          vm.startX = event.changedTouches[0].pageX;
        },
        touchEnd: function(event) {
          
          if (vm.startX - event.changedTouches[0].pageX > 50) {
            if (this.activeIndex == vm.question.sub_questions.length - 1) {
              vm.$emit("moveNext", {});
            }
          }
          if (event.changedTouches[0].pageX - vm.startX > 50) {
            if (this.activeIndex == 0) {
              vm.$emit("moveLast", {});
            }
          }
        }
      }
    });
  },
  methods: {
    questionTouchStart: function(event) {
      this.startX = event.changedTouches[0].pageX;
    },
    questionTouchMove: function(event) {},
    questionTouchEnd: function(event) {
      if (this.canTouchMove == false) {
        return;
      }
      // 下一组
      if (this.startX - event.changedTouches[0].pageX > 50) {
        if (
          event.currentTarget.dataset.currentIndex ==
          this.question.sub_questions.length - 1
        ) {
          this.$emit("moveNext", {});
        }
      }

      // 上一组
      if (event.changedTouches[0].pageX - this.startX > 50) {
        if (event.currentTarget.dataset.currentIndex == 0) {
          this.$emit("moveLast", {});
        }
      }
    },
    currentQuestionChange: function(current) {
      this.question.currentQuestionIndex = current;
      let eventDetail = {
        currentIndex: current,
        currentNum: this.question.sub_questions[current].num
      };
      this.$emit("currentQuestionNumChanged", eventDetail);
    },
    singleSelect: function(e) {
      this.$emit("singleSelectEvent", e);
    },
    mulSelect: function(e) {
      this.$emit("mulSelectEvent", e);
    },
    inputAnswer: function(e) {
      this.$emit("inputEvent", e);
    }
  },
  watch: {
    currentGroupIndex: {
      handler(newVal, oldVal) {
        if (newVal == this.groupIndex) {
          this.isShowResource = true;
        } else {
          this.isShowResource = false;
        }
      },
      immediate: true
    },
    question: {
      handler(newVal, oldVal) {
        let newTitle = newVal.content;
        newTitle = newTitle.replace(/<img/g, '<img style="width: 100%"');
        this.newTitle = newTitle;

        let hasResource = newVal.question_resource_url ? true : false;
        let hasContent = newVal.content ? true : false;
        let articleScrollHeight = 200;
        // if (hasContent || newVal.tag_title) {
        //   articleScrollHeight = 450 * SystemManager.getPerpxToPx();
        // } else if (hasResource) {
        //   articleScrollHeight = 240 * SystemManager.getPerpxToPx();
        // } else {
        //   articleScrollHeight = 0;
        // }
        this.hasResource = hasResource;
        this.hasContent = hasContent;
        this.articleScrollHeight = articleScrollHeight;
      },
      immediate: true
    }
  }
};
</script>

<style lang="less" scoped>
.swiper-container {
  width: 100%;
  height: 50vh;
}
.multiple-question-wrap {
  flex: 1;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  background-color: #fff;
}

.article_scroll {
  background-color: #f5f5f5;
}

.article_text {
  text-align: justify;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  line-height: 2;
}

.tag_title {
  margin-top: 0.1rem;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  line-height: 2;
  box-sizing: border-box;
}
</style>