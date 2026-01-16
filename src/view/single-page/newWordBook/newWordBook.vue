<template>
  <div>
    <div class="new-word-book-wrap">
      <div class="tool-bar">
        <div>共{{ wordCount }}词</div>
        <div class="menu">
          <p @click="add" style="margin-right: 0.2rem;">添加</p>
          <p @click="edit">编辑</p>
        </div>
      </div>

      <div class="body">
        <div class="scroll" :style="'height:' + scrollHeight + 'px;'">
          <div
            :id="index"
            class="new-word-group-item"
            v-for="(wordGroup, index) in wordGroups"
            :key="index"
          >
            <p class="initial-char">{{ wordGroup.key }}</p>
            <div
              class="new-word-item"
              v-for="(word, index) in wordGroup.children"
              :key="index"
            >
              <div
                v-if="isShowSelector"
                :class="isShowSelector ? 'fadeAni' : ''"
              >
                <img
                v-if="word.isChecked"
                  @click="handleSelectOne(word.head_char,word.new_word_id)"
                  class="radio"
                  mode="ascpectFill"
                  src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/selected.png"
                />
                <div class="cycle" @click="handleSelectOne(word.head_char,word.new_word_id)" v-else></div>
              </div>
              <div>
                <div class="word">{{ word.new_word }}</div>
                <div class="explan">{{ word.translation }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="filter-tag" v-if="wordGroups.length > 0">
          <div class="filter-tag-wrap">
            <div
              class="filter-tag-item"
              @click="handleGroupEvent(index)"
              v-for="(wordGroup, index) in wordGroups"
              :key="index"
            >
              {{ wordGroup.key }}
            </div>
          </div>
        </div>
      </div>

      <div
        :class="isShowSelector ? 'show-footer footer' : 'hide-footer footer'"
      >
        <div class="footer-btn-container">
          <p class="footer-p" @click="handleSelectAll">全选</p>
          <p class="footer-delete" @click="handleDelete">删除</p>
        </div>
        <div class="footer-p" @click="handleCancel">取消</div>
      </div>

      <div
        class="mask"
        v-if="showInputNewWordWindow"
        @click="closeFooter"
      ></div>

      <div
        :class="
          showInputNewWordWindow
            ? 'show-footer add-new-word-footer'
            : 'hide-footer add-new-word-footer'
        "
      >
        <input
          class="add-word-input"
          bindinput="inputNewWord"
          placeholder="请输入..."
          v-model="newWord"
        />
        <button class="add-word-button" @click="submitNewWord">确定</button>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
export default {
  name: "newWordBook",
  data() {
    return {
      isShowSelector: false,
      showInputNewWordWindow: false,
      isLoading: false,

      wordGroups: [],
      wordCount: 0,

      newWord: "",
      newWordLocation: "",
      scrollHeight: 0
    };
  },
  methods: {
    queryNewWrodList() {
      api.getNewWordNote().then(res => {
        this.wordConverter(res.msg);
      });
    },
    wordConverter(words) {
      let wordGroups = [];
      for (let word of words) {
        let key = word.head_char;
        word.isChecked = false;

        let groupExist = false;
        for (let group of wordGroups) {
          if (group.key == key) {
            groupExist = true;
            group.children.push(word);
          }
        }

        if (!groupExist) {
          wordGroups.unshift({
            key,
            children: [word]
          });
        }
      }
        this.wordGroups = wordGroups
        this.wordCount = words.length
    },

    edit() {
        this.isShowSelector = !this.isShowSelector
    },
    // 选中一个
    handleSelectOne(char,id) {
      var wordGroup = this.wordGroups.find(
        word => word.key == char
      );
      var word =
        wordGroup &&
        wordGroup.children.find(
          child => child.new_word_id == id
        );
      word.isChecked = !word.isChecked;
      this.wordGroups = this.wordGroups
    },
    // 全部选中
    handleSelectAll() {
      this.wordGroups.map(parent => {
        parent.children.map(child => {
          child.isChecked = true;
        });
      });
      this.wordGroups = this.wordGroups
    },
    // 全部取消选中
    handleCancel() {
      this.wordGroups.map(parent => {
        parent.children.map(child => {
          child.isChecked = false;
        });
      });
      this.wordGroups = this.wordGroups
      this.isShowSelector = false
    },
    handleDelete() {
      let that = this;
      // 已选生词本的new_word_id数组
      let child_checked = [];

      this.wordGroups.map(parent => {
        var child = parent.children.filter(child => child.isChecked);
        child &&
          child.length > 0 &&
          child.map(child_item => {
            child_checked.push(child_item.new_word_id);
          });
      });

      api
        .removeNewWord({
          new_word_id_arr: child_checked
        })
        .then(res => {
          this.isShowSelector = false
          this.queryNewWrodList();
        })
        .catch(error => {});
    },

    // 添加生词本
    add() {
      this.showInputNewWordWindow = !this.showInputNewWordWindow
    },
    closeFooter() {
      this.showInputNewWordWindow = false
    },
    // 输入新单词
    inputNewWord(e) {
      this.newWord = e.detail.value
    },
    // 提交新单词
    submitNewWord() {
      this.isLoading = true
      api.addNewWord({ word: this.newWord }).then(res => {
          this.newWord = ""
          this.queryNewWrodList();
          this.isLoading = false
        })
        .catch(error => {
          this.isLoading = false
        });
    },
    handleGroupEvent(index) {
      this.newWordLocation = index
    }
  },
  mounted() {
    this.queryNewWrodList();
  }
};
</script>

<style lang="less" scoped>

    .tool-bar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 10;
  padding:0.1rem 0.15rem;
  background: #F6F6F8;
  font-size: 0.14rem;
  color: #8C9095;
  border-bottom: 1px solid #eee;
   border-top: 1px solid #eee;
  box-sizing: border-box;
}

.menu {
  letter-spacing: 0.01rem;
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  display: flex;
  align-items: center;
}

/** body **/
.body {
  margin-top: 0.4rem;
}

.new-word-group-item {
  padding: 0.2rem;
  padding-right: 0.25rem;
  border-bottom: 1px solid #eee;
  margin-right: 0;
}

.initial-char {
  background: rgba(245, 166, 35, 0.10);
  border-radius: 0.02rem;
  font-size: 0.16rem;
  color: #f5a623;
  letter-spacing: 0;
  display: inline-block;
  width: 0.2rem;
  height: 0.2rem;
  text-align: center;
  line-height: 0.2rem;
  margin-bottom: 0.15rem;
}

.new-word-item {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 0.2rem;
}

.word {
  opacity: 0.8;
  font-size: 0.18rem;
  color: #030303;
  letter-spacing: 0;
  margin-bottom: 0.1rem;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.explan {
  font-size: 0.12rem;
  color: #8c9095;
  letter-spacing: 0;
}

.filter-tag {
  position: fixed;
  right: 0;
  top: 0.4rem;
  height: calc(100vh - 0.4rem);
  width: 0.35rem;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.filter-tag-wrap {
  font-size: 0.13rem;
  color: #8c9095;
  letter-spacing: 0;
  text-align: center;
}

.radio {
  width: 0.2rem;
  height: 0.2rem;
  border-radius: 50%;
  border: 1px  solid #eee;
  margin-right: 0.05rem;
  animation: fadeAni 0.3s ease-out;
  -webkit-animation: fadeAni 0.3s ease-out;
  -moz-animation: fadeAni 0.3s ease-out;
  -o-animation: fadeAni 0.3s ease-out;
}

@keyframes fadeAni {
  0% {
    width: 0;
  }

  100% {
    width: 0.2rem;
  }
}

@-webkit-keyframes fadeAni {
  0% {
    width: 0;
  }

  100% {
    width: 0.2rem;
  }
}

.filter-tag-item {
  margin-bottom: -0.03rem;
}

/** footer **/
.footer {
   border-top: 1px solid #eee;
  padding: 0.15rem 0.2rem;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
  transform: translateY(100%);
  transition: all 0.4s ease-in-out;
  box-sizing: border-box;
}

.footer-btn-container{
  display: flex;
  flex-direction: row;
  align-items: center;
}

.footer-text {
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
}

.footer-delete {
  opacity: 0.8;
  font-size: 0.14rem;
  letter-spacing: 0;
  margin-left: 0.4rem;
  color: #D0021B;
}

.mask {
  position: fixed;
  background: #030303;
  opacity: 0.5;
  top: 0;
  left: 0;
  bottom: 0;
  width: 100%;
  z-index: 10;
}


/** add newword footer **/
.add-new-word-footer {
   border-top: 1px solid #eee;
  padding: 0.15rem 0.1rem;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 0.5rem;
  background: #fff;
  transform: translateY(100%);
  transition: all 0.4s ease-in-out;
  box-sizing: border-box;
  z-index: 100;
}

.add-word-input {
  flex: 1;
  font-size: 0.15rem;
}

.add-word-button {
  width: 0.9rem;
  font-size: 0.15rem;
}

.show-footer {
  transform: translateY(0%);
}

.hide-footer {
  transform: translateY(100%);
}
.cycle{
    width: 0.2rem;
    height: 0.2rem;
    border-radius: 50%;
    border: 0.01rem solid #333333;
        margin-right: 0.05rem;
}


</style>
