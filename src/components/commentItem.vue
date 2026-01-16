<template>
  <div>
    <div class="comment-item">
      <img class="avator" mode="aspectFill" :src="item.avatar_url" />

      <div class="comment-content">
        <div class="nameAndTime">
          <div>{{ item.nickname }}</div>
          <!-- <div style='font-size: 0.24rem;'> {{DTC.datetimetodate(item.create_time)}}</div> -->
        </div>
        <div class="comment-word">{{ item.content }}</div>

        <div v-if="item.has_reply" class="line"></div>

        <div v-if="item.has_reply" class="author-info">
          <div>
            <p>作者回复</p>
          </div>
          <!-- <div> {{DTC.datetimetodate(item.editor_create_time)}} </div> -->
        </div>

        <div v-if="item.has_reply" class="author-word">
          {{ item.editor_content }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  props: {
    item: {
      type: Object
    }
  }
};
</script>

<style lang="less" scoped>

/* components/commentItem/commentItem.wxss */

.comment-item {
  display: flex;
  flex-direction: row;
}

.avator {
  width: 0.3rem;
  height: 0.3rem;
  border-radius: 50%;
}

.comment-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  margin-left: 0.1rem;
  box-sizing: border-box;
}

.nameAndTime {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  opacity: 0.5;
  font-size: 0.14rem;
  color: #030303;
}

.comment-word {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  font-size: 0.14rem;
  color: #030303;
  margin-top: 0.1rem;
  margin-bottom: 0.15rem;
  opacity: 0.8;
}

.line {
  width: 100%;
  height: 0.005rem;
  background-color: #ebebeb;
}

.author-info {
  margin-top: 0.15rem;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
}

.author-info view {
  font-size: 0.14rem;
  color: #030303;
}

.author-info view text {
  padding-left: 0.075rem;
  opacity: 0.5;
}

.author-info view:first-child {
  border-left: 0.03rem solid #f5a623;
}

.author-info view:last-child {
  opacity: 0.5;
  font-size: 0.12rem;
}

.author-word {
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.02rem;
  margin-top: 0.1rem;
  margin-bottom: 0.25rem;
}


</style>
