<template>
  <div class="multiple-question-wrap">
    <div class="article_scroll" style="height:100%;overflow-y:scroll">
      <div class="tag_title" v-if="question.tag_title">
        <span>{{question.tag_title}}</span>
      </div>
      <audio-simple
        v-if="(currentGroupIndex == groupIndex) && hasResource"
        :title="exerciseName"
        :src="question.question_resource_url"
      ></audio-simple>
      <div style="margin:0.15rem 0.1rem;">
        <!-- <rich-text class="article_text ql-editor" v-if="{{hasContent}}" nodes="{{newTitle}}"></rich-text> -->
        <div class="article_text ql-editor" v-if="hasContent" v-html="newTitle"></div>
      </div>
    </div>
    <div :class="`swiper-analysis-container${groupIndex}`">
      <div class="swiper-wrapper">
        <div
          class="swiper-slide"
          v-for="(sub_question , sub_question_idx) in question.sub_questions"
          :key="sub_question_idx"
        >
          <analysis-simple-question
            style="height:100%"
            :question="sub_question"
            :groupIndex="sub_question_idx"
            :currentGroupIndex="currentQuestionIndex"
            :parent="question"
            :isShowResource="currentGroupIndex == groupIndex"
            @playVideo="playVideo"
          ></analysis-simple-question>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swiper from "swiper";
import analysisSimpleQuestion from "@/components/exam/analyse/analysisSimpleQuestion.vue";
import audioSimple from "@/components/exam/audioSimple.vue";
export default {
  props: {
    exerciseName: String,
    currentGroupIndex: Number,
    groupIndex: Number,
    question: Object
  },
  data() {
    return {
      newTitle: "",
      hasResource: false,
      hasContent: false,
      isShowResource: false,
      articleScrollHeight: 0,
      currentQuestionIndex: 0
    };
  },
  components: {
    analysisSimpleQuestion: analysisSimpleQuestion,
    audioSimple: audioSimple
  },
  mounted() {
    let vm = this;
    let mySwiper = new Swiper(`.swiper-analysis-container${this.groupIndex}`, {
      loop: false,
      // 如果需要滚动条
      scrollbar: ".swiper-scrollbar",
      on: {
        slideChangeTransitionEnd: function() {
          vm.currentQuestionChange(this.activeIndex);
        },
        touchStart: function(event) {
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
      this.currentQuestionIndex = current;
      let eventDetail = {
        currentIndex: current,
        currentNum: this.question.sub_questions[current].num,
        categoryName: this.question.sub_questions[current].category_name
      };
      this.$emit("currentQuestionNumChanged", eventDetail);
    },
    singleSelect: function(e) {
      this.$emit("singleSelectEvent", e.detail);
    },
    mulSelect: function(e) {
      this.$emit("mulSelectEvent", e.detail);
    },
    inputAnswer: function(e) {
      this.$emit("inputEvent", e.detail);
    },
    playVideo: function(e) {
      this.$emit("playVideo", e.detail);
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
        let articleScrollHeight = 0;
        this.hasResource = hasResource;
        this.hasContent = hasContent;
      },
      immediate: true
    }
  }
};
</script>

<style lang="less" scoped>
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