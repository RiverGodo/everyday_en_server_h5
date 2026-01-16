<template>
  <div>
    <div class="wrongItem-wrap">
      <div
        class="wrongItem-container"
        bindtouchmove="ColumnItemTouchMove"
        bindtouchstart="ColumnItemTouchStart"
        bindtouchend="ColumnItemTouchEnd"
        :style="'transform: translateX(' + moveOffset + 'px)'"
        @click="handleWrongTap"
      >
        <div class="wrongItem-date">
          <div class="tag_border" v-if="item.category_name">
            <p class="tag_border_text">{{ item.category_name }}</p>
          </div>
          <div v-if="!item.category_name"></div>
          <div style="display:flex;flex-direction: row;">
            <p
              class="wrongItem_text"
              style="margin-right:0.2rem"
              v-if="item.group_type == 2"
            >
              共错{{ item.count }}题
            </p>
            <!-- <p class='wrongItem_text'>{{datetime_to_date_minute(item.create_time)}}</p> -->
          </div>
        </div>
        <div :class=" item.group_type == 2 ? 'wrongItem-article ql-editor' : 'wrongItem-title ql-editor' " v-html="item.question_content"></div>
      </div>
      <div
        catchtap="handleDelItem"
        class="wrongItemDelBtn"
        :style="'right:' + delMoveOffset + 'px'"
      >
        删除
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    item: {
      type: Object
    }
  },
  data() {
    return {
      showDelBtn: false,
      moveOffset: 0,
      delMoveOffset: -window.screen.height / 750 * 200,
      MaxMoveOffset: 0
    };
  },
  methods: {
    handleWrongTap() {
      this.$router.push({
        name: "wrongDetail",
        query: {
          question_id: this.item.question_id
        }
      });
    },
    ColumnItemTouchStart(e) {
      this.startPointX = e.touches[0].pageX;
      this.startPointY = e.touches[0].pageY;
      this.startMove = false;
      this.isVertical = false;
    },
    ColumnItemTouchMove(e) {
      // 如果已经开始水平移动就不管了，如果还没开始水平移动先进行了垂直移动，那就再也不用水平移动了
      if (
        !this.startMove &&
        Math.abs(this.startPointY - e.changedTouches[0].pageY) > 20
      ) {
        this.isVertical = true;
      }

      if (this.isVertical) {
        return;
      }

      var during = this.startPointX - e.changedTouches[0].pageX;

      if (Math.abs(during) > 20) {
        this.startMove = true;
      }

      if (!this.startMove) {
        return;
      }

      if (during > this.MaxMoveOffset) {
        during = this.MaxMoveOffset;
      } else if (during < -this.MaxMoveOffset) {
        during = -this.MaxMoveOffset;
      }

      if (this.data.showDelBtn) {
        // 删除状态右划没用
        if (during > 0) {
          return;
        }
        this.delMoveOffset = during,
        this.moveOffset = -this.MaxMoveOffset - during
      } else {
        // 正常状态左划没用
        if (during < 0) {
          return;
        }
        this.delMoveOffset = -this.MaxMoveOffset + during,
        this.moveOffset = -during
      }
    },
    ColumnItemTouchEnd(e) {
      if (this.isVertical || !this.startMove) {
        return;
      }
      var during = this.startPointX - e.changedTouches[0].pageX;
      if (this.data.showDelBtn) {
        if (during < -(this.MaxMoveOffset / 6)) {
            this.showDelBtn = false,
            this.delMoveOffset = -this.MaxMoveOffset,
            this.moveOffset = 0
        } else if (during < 0 && during >= -(this.MaxMoveOffset / 6)) {
            this.showDelBtn = true,
            this.delMoveOffset = 0,
            this.moveOffset = -this.MaxMoveOffset
        }
      } else {
        if (during > this.MaxMoveOffset / 6) {
            this.showDelBtn = true,
            this.delMoveOffset = 0,
            this.moveOffset = -this.MaxMoveOffset
        } else if (during > 0 && during <= this.MaxMoveOffset / 6) {
            this.showDelBtn = false,
            this.delMoveOffset = -this.MaxMoveOffset,
            this.moveOffset = 0
        }
      }
    },
    handleDelItem(event) {
      api
        .removeWrongNote({ question_id: this.data.item.question_id })
        .then(res => {
          this.triggerEvent("remove");
        });
    }
  },
  mounted() {
    this.MaxMoveOffset = window.screen.height / 750 * 200;
  }
};
</script>

<style lang="less" scoped>

    /* components/wrongItem/wrongItem.wxss */

.wrongItem-wrap {
  position: relative;
  overflow: hidden;
  height: 1.2rem;
    border-bottom: 1px solid #eee;
}

.wrongItem-container {
  display: flex;
  flex-direction: column;
  padding: 0.15rem 0.15rem;
  // border-bottom: 1px solid #eee;
  width: 100vw;
  box-sizing: border-box;
}

.tag_border {
  display: flex;
  background: rgba(245, 166, 35, 0.10);
  border-radius: 0.02rem;
  padding: 0rem 0.05rem;
  overflow: hidden;
  margin-right: 0.08rem;
}

.tag_border_text {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

.wrongItem-date {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.wrongItem_text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.wrongItem-title {
  flex: 1;
  margin-top: 0.1rem;
  opacity: 0.8;
  font-size: 0.12rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.18rem;
}

.wrongItem-article {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
//   -webkit-line-clamp: 3;
  flex: 1;
  margin-top: 0.1rem;
  opacity: 0.8;
  font-size: 0.12rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 2;
}

.wrongItemDelBtn {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f44336;
  width: 1rem;
  height: 100%;
  right: 0;
  top: 0;
  bottom: 0;
  color: #fff;
  font-size: 0.14rem;
}


</style>
