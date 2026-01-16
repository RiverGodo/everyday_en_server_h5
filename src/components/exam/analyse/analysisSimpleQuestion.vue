<template>
  <div class="simple-question-wrap" style="height:100%;overflow-y:scroll">
    <div class="tag_title" v-if="question.tag_title">
      <span>{{question.tag_title}}</span>
    </div>
    <analysis-single-selection
      v-if="question.question_type == 1"
      :question="question"
      :isShowResource="currentGroupIndex == groupIndex && isShowResource"
      :parent="parent"
      @playVideo="playVideo"
      @singleSelectEvent="singleSelect"
    />
    <analysis-multiple-selection
      v-if="question.question_type == 2"
      :question="question"
      :isShowResource="currentGroupIndex == groupIndex && isShowResource"
      :parent="parent"
      @playVideo="playVideo"
      @mulSelectEvent="mulSelect"
    />
    <analysis-filling-blank
      v-if="question.question_type == 3"
      :question="question"
      :isShowResource="currentGroupIndex == groupIndex && isShowResource"
      :parent="parent"
      @playVideo="playVideo"
      @inputEvent="inputAnswer"
    />
  </div>
</template>

<script>
import analysisFillingBlank from "@/components/exam/analyse/analysisFillingBlank.vue";
import analysisSingleSelection from "@/components/exam/analyse/analysisSingleSelection.vue";
import analysisMultipleSelection from "@/components/exam/analyse/analysisMultipleSelection.vue";
export default {
  props: {
    question: Object,
    parent: Object,
    currentGroupIndex: Number,
    groupIndex: Number,
    isShowResource: Boolean
  },
  data() {
    return {
    };
  },
  components: {
    analysisFillingBlank: analysisFillingBlank,
    analysisSingleSelection: analysisSingleSelection,
    analysisMultipleSelection: analysisMultipleSelection
  },
  methods: {
    singleSelect: function(e) {
      this.triggerEvent("singleSelectEvent", e);
    },
    mulSelect: function(e) {
      this.triggerEvent("mulSelectEvent", e);
    },
    inputAnswer: function(e) {
      this.triggerEvent("inputEvent", e);
    },
    playVideo: function(e) {
      this.triggerEvent("playVideo", e);
    }
  }
};
</script>

<style>
</style>