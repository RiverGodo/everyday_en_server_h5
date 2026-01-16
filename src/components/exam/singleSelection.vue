<template>
  <div style="height:100%;overflow-y:scroll">
    <div class="problem">
      <div class="ql-editor" v-html="newTitle"></div>
    </div>
    <div class="option_container">
      <div @click="handleSelect(option)" v-for="(option,idx) in options" :key="idx" class="option">
        <div :class="option.isSelected ? 'option_selected' : 'option_unselected'">{{option.index}}</div>
        <span v-if="!option.isImg" class="option_content">{{option.option}}</span>
        <img v-if="option.isImg" class="option_img" :src="option.src" />
      </div>

      <div style="height:1rem;width:100%"></div>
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
  mounted() {
    // console.log(this.newTitle);
    // console.log(this.options);
  },
  methods: {
    handleSelect(option) {
      let currentOption = option;
      this.options.map(option => {
        if (option.index == currentOption.index) {
          option.isSelected = true;
        } else {
          option.isSelected = false;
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
      this.$emit("singleSelectEvent", eventDetail);
    }
  },
  watch: {
    question: {
      handler(newVal, oldVal) {
        // 处理题干 U标签和默认图片100%样式
        let newTitle = newVal.title;
        let reg = /<u>[^<]+<\/u>/g;
        let arr = newTitle.match(reg);
        if (this.question.category_id === 2) {
          for (let index in arr) {
            newTitle = newTitle.replace(arr[index], "<span>____</span>");
          }
        }

        // newTitle = newTitle.replace(/<p>/gi, '<p class="p_class">');
        this.newTitle = newTitle.replace(/<img/g, '<img class="image"');

        // 处理选项中的图片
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
        } else {
          this.options = newVal.options;
        }
        console.log("???");
      },
      immediate: true
    }
  }
};
</script>
<style lang="less">
.ql-editor .p_class {
  width: 90%;
  padding: 20rpx 0;
  margin: 0 auto;
}
.ql-editor .p_class:last-child {
  width: 95%;
  padding-left: 5%;
  padding-top: 0.1rem;
  padding-bottom: 0.1rem;
  background: #fff;
}
</style>
<style lang="less" scoped>
.ql-editor {
  text-align: justify;
}

.ql-editor .image {
  width: 100%;
}

.problem {
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.25rem;
  background: #eeeeee;
  padding: 0.15rem;
}

.option_container {
  padding-top: 0.15rem;
  padding-left: 0.15rem;
  padding-right: 0.15rem;
}

.option {
  // height: 50px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
  margin-bottom: 0.2rem;
}

.option:active {
  opacity: 0.5;
}

.option_unselected {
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

.option_selected {
  margin-right: 0.15rem;
  border: 0.02rem solid #f5a623;
  width: 0.4rem;
  height: 0.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-size: 0.18rem;
  color: #fff;
  letter-spacing: 0;
  background: #f5a623;
}
.option_content {
  flex: 1;
  text-align: left;
}
.option_img {
  width: 1rem;
  height: 1rem;
}
</style>