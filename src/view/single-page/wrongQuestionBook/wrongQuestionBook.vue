<template>
  <div>
    <div class="wrong-question-book">
      <!-- <div class="wrong-que-book-header" style="width: {{headerWidth}}px">
    <div wx:for="{{categoryGroups}}" wx:key="{{item.category_id}}">
      <text class="item {{current_category_id == item.category_id ? 'active' : ''}}" @click="handleChangePage" data-id="{{item.category_id}}">{{item.category_name}}</text>
    </div>
  </div> -->
      <div class="wrong-question-book-header" @click="selectCategoty">
        <p class="header-text">{{ currentSelectCategory.category_name }}</p>
        <img
          v-if="!isShowSelectPanel"
          class="wrong-question-book-header-icon"
          mode="aspectFit"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/down.png"
        />
        <img
          v-if="isShowSelectPanel"
          class="wrong-question-book-header-icon"
          mode="aspectFit"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/up.png"
        />
      </div>
      <div class="wrong-que-book-body">
        <wrong-item
          v-for="(item, index) in currentSelectCategory.questions"
          :key="index"
          :item="item"
          @click="pxove"
        ></wrong-item>
      </div>

      <div class="mask" v-if="isShowSelectPanel" @click="selectCategoty"></div>

      <div class="selectPanel" v-if="isShowSelectPanel">
        <div
          class="category_item"
          v-for="(category, index) in categoryGroups"
          :key="index"
          @click="selectChange(category)"
        >
          <p
            :class="
              currentSelectCategory.category_id == category.category_id
                ? 'selected_text'
                : 'normal-text'
            "
          >
            {{ category.category_name }}
          </p>
          <img
            v-if="currentSelectCategory.category_id == category.category_id"
            class="selected-icon"
            mode="aspectFit"
            src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/checked.png"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import wrongItem from "../../../components/wrongItem";
import * as api from "../../../api/data.js";
export default {
  name: "wrongQuestionBook",
  data() {
    return {
      isShowSelectPanel: false,
      categoryGroups: [],
      currentSelectCategory: {
        category_id: 0,
        category_name: "全部"
      }
    };
  },
  components: {
    wrongItem
  },
  mounted() {
    api.getWrongNote().then(res => {
        // console.log(res);
        
      this.wrongNotesConvert(res.msg.wrongs, res.msg.categorys);
      this.currentSelectCategory = this.categoryGroups[0]
    });
  },
  methods: {
    wrongNotesConvert(wrongs, categorys) {
      let categoryGroups = [];
      categoryGroups.push({
        category_id: 0,
        category_name: "全部",
        questions: wrongs
      });
      this.category = categorys
      for (let category of categorys) {
        let questions = [];
        for (let question of wrongs) {
          if (question.category_id == category.category_id) {
            questions.push(question);
          }
        }
        categoryGroups.push({
          category_id: category.category_id,
          category_name: category.category_name,
          questions: questions
        });
      }
      this.categoryGroups = categoryGroups
    },
    selectCategoty() {
        this.isShowSelectPanel = !this.isShowSelectPanel
    },
    selectChange(e) {
        this.currentSelectCategory = e
        this.isShowSelectPanel = !this.isShowSelectPanel
    },
    pxove(e) {
      api.getWrongNote().then(res => {
        this.wrongNotesConvert(res.wrongs, res.categorys);
        let currentid = this.currentSelectCategory.category_id;
        let currentSelectCategory = this.categoryGroups.find(item => {
          return item.category_id == currentid;
        });
        this.currentSelectCategory = currentSelectCategory
      });
    }
  }
};
</script>

<style lang="less" scoped>

    .wrong-question-book {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  height: 100vh;
  position: relative;
}

/* .wrong-que-book-header {
  display: flex;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #fff;
  z-index: 100;
  border-bottom: 0.01rem solid #eee;
  overflow: auto;
}

.wrong-que-book-header view {
  flex: 0 0 25%;
  height: 0.41rem;
  line-height: 0.3rem;
  text-align: center;
}

.wrong-que-book-header .item {
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0.005rem;
  padding-bottom: 0.12rem;
}

.wrong-que-book-header .active {
  border-bottom: 0.03rem solid #f5a623;
} */

.wrong-question-book-header {
  display: flex;
  height: 0.5rem;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0rem 0.15rem;
  box-sizing: border-box;
  border-bottom: 1px solid #eee;
   border-top: 1px solid #eee;
}

.header-text {
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0.005rem;
}

.wrong-question-book-header-icon {
  height: 0.16rem;
  width: 0.1rem;
}

.wrong-que-book-body {
  height: 100%;
  overflow-y: auto;
}

.mask {
  position: absolute;
  background-color: #000;
  opacity: 0.4;
  top: 0.5rem;
  left: 0rem;
  right: 0rem;
  bottom: 0rem;
}

.selectPanel {
  position: absolute;
  height: 2.5rem;
  background-color: #fff;
  top: 0.5rem;
  left: 0rem;
  right: 0rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 0.1rem 0rem;
  overflow-y: auto;
}

.category_item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 0.1rem 0.15rem;
}

.selected-icon {
  width: 0.13rem;
  height: 0.15rem;
}

.selected_text {
  font-size: 0.14rem;
  color: #f5a623;
  letter-spacing: 0.005rem;
}

.normal-text {
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.005rem;
}


</style>
