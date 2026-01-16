<template>
  <div>
    <div class="problem">
      <!-- <rich-text class="ql-editor" nodes="{{newTitle}}"></rich-text> -->
      <div class="ql-editor" v-html="newTitle"></div>
    </div>

    <div class="option_container">
      <div @click="handleSelect(option)" v-for="(option,idx) in options" :key="idx" class="option">
        <div
          :class="[`${option.isSelected ? 'option_selected' : 'option_unselected'}`]"
        >{{option.index}}</div>
        <div v-if="!option.isImg" class="option_content">{{option.option}}</div>
        <img v-if="option.isImg" class="option_img" :src="option.src" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["question"],
  data() {
    return {
      newTitle: "",
      options: []
    };
  },
  methods: {
    handleSelect: function(option) {
      let currentOption = option;
      this.options.map(option => {
        if (option.index == currentOption.index) {
          option.isSelected = !option.isSelected;
        }
      });

      let answers = [];
      this.options.map(option => {
        if (option.isSelected) {
          answers.push(option.index);
        }
      });

      var eventDetail = {
        options: this.options,
        my_answers: answers,
        question_id: this.question.question_id
      };
      this.$emit("mulSelectEvent", eventDetail);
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
        this.newTitle = newTitle;

        if (typeof newVal.options === "string") {
          let options = JSON.parse(newVal.options).map(item => {
            if (item.option.indexOf("<img") > -1) {
              item.isImg = true;
              let srcReg = /src=[\'\"]?([^\'\"]*)[\'\"]?/i;
              let src = item.option.match(srcReg);
              item.src = src[0].substring(5, src[0].length - 1);
            }
            item.isSelected = false;
            return item;
          });
          this.options = options;
        }
      },
      immediate: true
    }
  }
};
</script>

<style>
</style>