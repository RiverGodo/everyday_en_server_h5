<template>
  <div>
      <div v-for="(item, index) in dataSource" :key="index + 'q'">
          <div v-show="headerName == 'recordHeader'" name="recordHeader">
      <div class="recordHeader">
        <div>{{ item.key }}</div>
        <div>{{ item.children.length }}题</div>
      </div>
    </div>

    <div v-for="(records, index) in item.children" :key="index" v-show="itemName == 'recordItem'" name="recordItem">
      <div class="recordItem-warp" @click="handleTapRecordItem(records.log_id)">
        <div class="recordItem">
          <div class="recordItem-title">
            <div class="tag_border" v-if="records.package_category_name">
              <p>{{ records.package_category_name }}</p>
            </div>
            <div class="title">
              {{ records.name }}
            </div>
          </div>
          <div class="recordItem-date">
            共{{ records.total_count }}题 用时{{ secondtominute(records.use_time) }}
         
          </div>
        </div>
        <div class="recordItem-score-container" v-if="records.exercise_type == 1">
          <p class="recordItem-score">{{ records.total_score }}</p>
          <p class="recordItem-score-text">得分</p>
        </div>
        <div class="recordItem-score-container" v-if="records.exercise_type != 1">
          <div style="    display: flex; align-items: center;">
            <p class="recordItem-score">{{ fixed(records.right_percent * 100) }}</p>
            <p class="recordItem-score-text" style="color:#15cc6a;">%</p>
          </div>
          <p class="recordItem-score-text">正确率</p>
        </div>
      </div>
    </div>
      </div>
    

    <div v-show="itemName == 'wrongItem'" name="wrongItem">
      <div
        class="wrongItem-wrapper"
        bindtouchmove="wrongItemtouchMove"
        bindtouchstart="wrongItemtouchStart"
        bindtap="handleWrongTap"
      >
        <div
          class="wrongItem"
          :style="
            showDelBtn
              ? 'transform: translateX(1rem)'
              : 'transform: translateX(0rem)'
          "
        >
          <div class="wrongItem-date">
            <p>{{ createTime }}</p>
            <p v-if="is_group">共错{{ count }}题</p>
          </div>
          <div
            v-html="is_group ? article_content : question_content"
            :class="
              is_group
                ? 'wrongItem-article ql-editor'
                : 'wrongItem-title ql-editor'
            "
          ></div>
        </div>
        <div
          catchtap="handleDelItem"
          class="wrongItemDelBtn"
          :style="showDelBtn ? 'right:0rem' : 'right:-1rem'"
        >
          删除
        </div>
      </div>
    </div>

    <div v-for="(item, index) in dataSource" :key="index">
      <div bindtap="handleExpandChild">
        <!-- <div is="{{headerName}}" data="{{...item}}" /> -->
      </div>
      <!-- <div is="{{itemName}}" data="{{...child_item, item}}" wx:key="child_idx" v-if="{{item.isExpand}}" wx:for="{{item.children}}" wx:for-index="child_idx" wx:for-item="child_item" /> -->
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
        showDelBtn: false,
        key:"",
        children:"",
        package_category_name:"",
        name:"",
        total_count:0,
        exercise_type:"",
        createTime:"",
        is_group:"",
        question_content:""
    };
  },
  props: {
    dataSource: {
      type: Array
    },
    headerName: {
      type: String
    },
    itemName: {
      type: String
    },
    disableExpend: {
      type: Boolean
    },
    headerName:{
      type:String
    },
    itemName:{
      type:String
    }
  },
  methods:{
       fixed (num) {
  return num.toFixed(0)
},
 secondtominute(totalSecond) {
      var hour = parseInt(totalSecond / 3600);
      if (hour.toString().length == 1) {
        hour = "0" + hour;
      }
      var minute = parseInt((totalSecond % 3600) / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      return hour + ":" + minute;
    },
      handleExpandChild: function (event) {
      if (this.data.disableExpend) {
        return
      }

      let newDataSource = this.data.dataSource.map(item => {
        if (item.key == event.currentTarget.dataset.item.key) {
          item.isExpand = !item.isExpand;
        }
        return item
      })

      this.setData({
        dataSource: newDataSource
      })
    },
    handleTapRecordItem: function (event) {
      this.$router.push({
          name:"examResult",
          query:{
              log_id:event
          }
      })
    },
    handleWrongTap: function (event) {
      var that = this;
      ClickManager.freeze(function () {
        wx.navigateTo({
          url: '../wrongDetail/wrongDetail?question_id=' + event.currentTarget.dataset.questionid + '&is_group=' + event.currentTarget.dataset.isgroup
        })
      })
    },
    wrongItemtouchStart(e) {
      this.startPointX = e.touches[0].pageX;
    },
    wrongItemtouchMove(event) {
      var during = this.startPointX - event.touches[0].pageX

      if (during < 0 && Math.abs(during) > 50) {
        let newDataSource = this.data.dataSource.map(item => {
          if (item.key == event.currentTarget.dataset.item.key) {
            item.children.find(itemChild => {
              if (event.currentTarget.dataset.isgroup) {
                return itemChild.question_article_id == event.currentTarget.dataset.questionid
              } else {
                return itemChild.question_id == event.currentTarget.dataset.questionid
              }
            }).showDelBtn = false
          }
          return item
        })
        // 隐藏删除按钮
        this.setData({
          dataSource: newDataSource
        })
      } else if (during > 0 && Math.abs(during) > 50) {
        let newDataSource = this.data.dataSource.map(item => {
          if (item.key == event.currentTarget.dataset.item.key) {
            item.children.find(itemChild => {
              if (event.currentTarget.dataset.isgroup) {
                return itemChild.question_article_id == event.currentTarget.dataset.questionid
              } else {
                return itemChild.question_id == event.currentTarget.dataset.questionid
              }
            }).showDelBtn = true
          }
          return item
        })
        // 显示删除按钮
        this.setData({
          dataSource: newDataSource
        })
      }
    },
    // TODO 删除
    handleDelItem(event) {
      let param = {}
      if (event.currentTarget.dataset.isgroup) {
        param.question_article_id = event.currentTarget.dataset.questionid
      } else {
        param.question_id = event.currentTarget.dataset.questionid
      }

      api.removeWrongNote(param).then(res => {
        let group = this.data.dataSource.find(item => {
          return item.key == event.currentTarget.dataset.item.key
        })
        if (group) {
          removeByValue(group.children, event.currentTarget.dataset.isgroup, event.currentTarget.dataset.questionid)
          this.setData({
            dataSource: this.data.dataSource
          })
        }
      })
    },
 removeByValue(arr, isgroup, val) {
  for (var i = 0; i < arr.length; i++) {
    if (isgroup) {
      if (arr[i].question_article_id == val) {
        arr.splice(i, 1);
        break;
      }
    } else {
      if (arr[i].question_id == val) {
        arr.splice(i, 1);
        break;
      }
    }
  }
}
  }
};
</script>

<style lang="less" scoped>

/* components/sectionList/sectionList.wxss */

.recordHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f6f6f8;
  height: 0.5rem;
  font-size: 0.075rem;
  color: #8c9095;
  letter-spacing: 0.0025rem;
  opacity: 0.8;
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  border-bottom: 1px solid #eee;
}

.recordItem-warp {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0.2rem 0.15rem;
  border-bottom: 1px solid #eee;
}

.recordItem {
  display: flex;
  flex-direction: column;
}

.recordItem-warp:active {
  opacity: 0.5;
}

.recordItem .recordItem-title {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
}

.recordItem .recordItem-title .title {
  color: #030303;
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-size: 0.16rem;
}

.recordItem .recordItem-title .tag_border {
  display: flex;
  background: rgba(245, 166, 35, 0.10);
  border-radius: 0.02rem;
  padding: 0rem 0.05rem;
  overflow: hidden;
  margin-right: 0.08rem;
}

.recordItem .recordItem-title .tag_border p {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

.recordItem .recordItem-date {
  margin-top: 0.12rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0.01rem;
}

.recordItem-score-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 0.4rem;
}

.recordItem-score {
  font-size: 0.18rem;
  color: #15cc6a;
  letter-spacing: 0;
}

.recordItem-score-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0.005rem;
}

.wrongItem {
  display: flex;
  flex-direction: column;
  padding: 0.15rem 0.15rem;
  border-bottom: 1px solid #eee;
  width: 100vw;
}

.wrongItem .wrongItem-date {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.wrongItem text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.wrongItem .wrongItem-title {
  flex: 1;
  margin-top: 0.075rem;
  opacity: 0.8;
  font-size: 0.12rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.18rem;
}

.wrongItem .wrongItem-article {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  flex: 1;
  margin-top: 0.075rem;
  opacity: 0.8;
  font-size: 0.12rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.18rem;
}

.wrongItemDelBtn {
  background: red;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0.5rem;
  position: absolute;
  right: -0.5rem;
  top: 0;
  bottom: 0;
  max-height: 100%;
  font-size: 0.15rem;
}

.wrongItem-wrapper {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: flex-start;
  position: relative;
  overflow: hidden;
}


</style>
