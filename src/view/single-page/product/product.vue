<template>
  <div>
    <div
      class="page-product-wrap"
      :style="
        msg.exercise_id == 0 && msg.type !=6 ? 'padding-bottom:0rem' : 'padding-bottom:1rem'
      "
    >
      <video
        id="myVideo"
        v-if="msg.type == 2"
        class="video"
        :src="msg.online_resource_url"
        :autoplay="msg.autoplay"
        bindtimeupdate="bindtimeupdate"
        webkit-playsinline
        playsinline
        x5-video-player-type="h5"
        x5-video-player-fullscreen="true"
        controls
      ></video>
      <video
        id="myVideo"
        v-if="msg.type == 3"
        class="video"
        :src="msg.online_resource_url"
        :poster="msg.cover_img"
        style="background-color: #333;"
        controls
      ></video>
      <div v-if="msg.type == 5">
        <div v-if="isover(msg.start_time) && !isover(msg.end_time)">
          <live-player :src="msg.online_resource_url" mode="live" autoplay class="video" />
        </div>
        <div v-else class="live_container">
          <img class="live_cover" mode="aspectFill" :src="msg.cover_img" />
          <div class="live_detail">
            <div>
              <p class="live_text">直播时间：</p>
              <p class="live_text">
                <!-- {{ datatimetodayandtime(start_time, end_time) }} -->
              </p>
            </div>
            <div v-if="!isover(msg.start_time)">
              <form report-submit bindsubmit="formSubmit" v-if="!msg.is_pre_buy">
                <button
                  formType="submit"
                  style="margin-top:0.2rem;color:#F5A623;background-color:transparent"
                  size="mini"
                >我要预约</button>
              </form>
              <p class="live_text" v-if="msg.is_pre_buy">已预约</p>
            </div>
            <p class="live_text" v-if="isover(msg.end_time)">已结束</p>
          </div>
        </div>
      </div>
      <div class="product-header">
        <div
          class="exam_count_container"
          v-if="msg.type != 2 && msg.type != 5 && msg.exercise_id != 0"
        >
          <p class="exam_count">{{ msg.do_exercise_count }}</p>
          <p class="exam_count_text">做题次数</p>
        </div>
        <div class="header-cover" v-if="msg.type != 2 && msg.type != 5 && msg.type != 3">
          <img :src="msg.cover_img" />
        </div>
        <div
          :class="
            msg.type == 2 || msg.type == 5 ? 'header-title-video' : 'header-title'
          "
        >{{ msg.product_name }}</div>
        <div
          :class="msg.type == 2 || msg.type == 5 ? 'header-sub-video' : 'header-sub'"
        >{{ msg.product_short_desc }}</div>

        <div class="artical-content" v-if="msg.type == 1">
          <div class="detail">
            <div v-html="msg.detail"></div>
          </div>
        </div>

        <div
          :class="
            msg.type == 2 || msg.type == 5 ? 'header-bottom-video' : 'header-bottom'
          "
        >
          <div style="display: flex;flex-direction:row;">
            <p v-if="(msg.type == 2 || msg.type == 5) && msg.exercise_id != 0">做题次数</p>
            <p
              style="margin-right:0.3rem;color:#f5a623"
              v-if="(msg.type == 2 || msg.type == 5) && msg.exercise_id != 0"
            >{{ msg.do_exercise_count }}</p>
            <p style="margin-right:0.3rem">{{ msg.read_count }}人阅读</p>
            <!-- <p>{{ datetime_to_date_minute(update_time) }}</p> -->
          </div>
          <div>来源: {{ fromId_to_string(msg.from) }}</div>
        </div>
      </div>

      <div class="product-body">
        <div v-if="msg.type != 1" class="product-body-header">简介</div>

        <div class="product-body-detail" v-if="msg.type != 1">
          <div class="detail" :style="msg.isShowExpandBtn ? 'max-height:2.8rem' : ''">
            <div v-html="msg.detail"></div>
          </div>
          <div class="mask" :style="msg.isShowExpandBtn ? 'display:flex' : 'display:none'"></div>
          <div class="expandBtn" @click="hanldeExpand">
            <p>{{ msg.isShowExpandBtn ? "显示全部" : "收起" }}</p>
          </div>
        </div>

        <div v-if="msg.type == 2">
          <div
            class="seekItem"
            v-for="(seekItem, index) in msg.online_resource_ex"
            :key="index"
            bindtap="goseek"
            :data-item="seekItem"
          >
            <div class="currentPlay" v-if="seekItem.isCurrent">
              <img
                class="seek_img"
                src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/imgs/player_play.png"
              />
            </div>
            <p v-if="!seekItem.isCurrent" class="seek_text">{{ secondformat(seekItem.seek) }}</p>
            <p :class="seekItem.isCurrent ? 'seek_name_highLight' : 'seek_name'">{{ seekItem.name }}</p>
            <div class="seek_line" v-if="index != msg.online_resource_ex.length - 1"></div>
          </div>
        </div>

        <div class="product-body-header">
          <p>评论 ({{ msg.comment_count }})</p>
          <div @click="handleWriteComment" class="comment_write_container">
            <img
              class="comment_write_image"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/comment.png"
            />
            <p class="comment_write_text">写评论</p>
          </div>
        </div>

        <div class="comment-wrapper">
          <div v-if="msg.comments.length == 0" class="no-comment">暂无评论</div>
          <div v-else class="comment-list">
            <comment-item
              wx:key="comment_id"
              v-for="(item, index) in msg.comments"
              :key="index"
              :item="item"
            />
          </div>
          <!--<div v-if="{{exercise_id !=0 && comments.length> 0 && isShowExpandCommentBtn}}">
        <div class='mask'></div>
        <div class="expandBtn" bindtap="hanldeCommentExpand">
          <p>显示全部</p>
        </div>
          </div>-->
        </div>
      </div>
      <div class="product-footer" v-if="msg.exercise_id != 0">
        <button v-if="msg.type === 4" @click="startLearning" class="product-footer-btn">开始练习</button>
        <button v-else @click="startLearning" class="product-footer-btn">开始测评</button>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import commentItem from "../../../components/commentItem";
export default {
  name: "product",
  data() {
    return {
      msg: {
        autoplay: false,
        isShowExpandBtn: true,
        isShowExpandCommentBtn: true,
        isShowAudio: false,
        package_id: 0,
        product_id: 0,
        product_name: "",
        product_short_desc: "",
        cover_img: "",
        product_desc: "",
        exercise_id: 0,
        from: "",
        do_exercise_count: 0,
        type: 0,
        open_time: "2017-11-11",
        price: "0",
        create_time: "2017-11-11",
        read_count: 0,
        comment_count: 0,
        is_pre_buy: 0,
        exercise_type: -1,
        isExercise: 0,
        is_scheme: false,
        comments: [],
        online_resource_ex: [],
        update_time: "",
        detail: ""
      }
    };
  },
  methods: {
    async init() {
      this.msg.isShowAudio = true;
      await api
        .getProductDetail({
          product_id: this.msg.product_id
        })
        .then(res => {
          res.msg.detail = res.msg.detail.replace(
            /<img/g,
            '<img style="width: 100%"'
          );
          this.msg = { ...this.msg, ...res.msg };
          
          // 埋点
          TDAPP.onEvent(`进入文章${res.msg.product_id}`);

          if (
            res.msg.is_buy == 0 &&
            res.msg.is_try_view != 1 &&
            !this.msg.is_scheme
          ) {
            this.$router.push({
              name: "buyProduct",
              query: {
                product_id: this.msg.product_id,
                package_id: this.msg.package_id
              }
            });
          }
        });

      api
        .getCommentList({
          product_id: this.msg.product_id
        })
        .then(res => {
          this.msg.comments = res.msg.comments;
        });
    },
    hanldeExpand() {
      this.msg.isShowExpandBtn = !this.msg.isShowExpandBtn;
    },
    handleWriteComment() {
      this.$router.push({
        name: "comment",
        query: {
          product_id: this.msg.product_id,
          name: this.msg.product_name
        }
      });
    },
    startLearning() {
      if (
        this.msg.exercise_type === 1 ||
        this.msg.exercise_type === 2 ||
        this.msg.exercise_type === 6
      ) {
        // 按照练习类型跳转
        this.$router.push({
          name: "stageExam",
          query: {
            exercise_id: this.msg.exercise_id,
            product_id: this.msg.product_id,
            package_id: this.msg.package_id,
            exercise_type: this.msg.exercise_type
          }
        });
        return;
      }

      if (this.msg.exercise_type == 3) {
        // 检测是否做过分级营测试 isExercise 是否测试(0 没测过 1测过)
        if (this.msg.isExercise == 1) {
          //跳转到结果
          this.$router.push({
            name: "presentation",
            query: {
              exercise_id: this.msg.exercise_id
            }
          });
        } else {
          this.$router.push({
            name: "normalExam",
            query: {
              product_id: this.msg.product_id,
              package_id: this.msg.package_id,
              exercise_id: this.msg.exercise_id
              // status: 1
            }
          });
        }
      } else if (this.msg.exercise_type == 5) {
        this.$router.push({
          name: "adaptiveTest",
          query: {
            product_id: this.msg.product_id,
            package_id: this.msg.package_id,
            exercise_id: this.msg.exercise_id
          }
        });
      } else {
        this.$router.push({
          name: "normalExam",
          query: {
            product_id: this.msg.product_id,
            package_id: this.msg.package_id,
            exercise_id: this.msg.exercise_id
          }
        });
      }
    },
    isover(datetime) {
      var date = new Date(datetime);
      if (new Date() - date > 0) {
        return true;
      } else {
        return false;
      }
    },
    fromId_to_string(id) {
      var result = "";
      switch (id) {
        case "1":
          result = "原创";
          break;
        case "2":
          result = "整理";
          break;
        case "3":
          result = "转载";
          break;
        case "4":
          result = "其他";
          break;
        default:
          result = "未知";
          break;
      }
      return result;
    },
    datatimetodayandtime(start, end) {
      var startdate = getDate(start);
      var enddate = getDate(end);

      var result = startdate.getMonth() + 1 + "/" + startdate.getDate();

      var starthour = startdate.getHours().toString();
      if (starthour.toString().length == 1) {
        starthour = "0" + starthour;
      }
      var startminute = startdate.getMinutes().toString();
      if (startminute.toString().length == 1) {
        startminute = "0" + startminute;
      }

      result += " " + starthour + ":" + startminute + " - ";

      var endhour = enddate.getHours().toString();
      if (endhour.toString().length == 1) {
        endhour = "0" + endhour;
      }
      var endminute = enddate.getMinutes().toString();
      if (endminute.toString().length == 1) {
        endminute = "0" + endminute;
      }

      result += endhour + ":" + endminute;

      return result;
    },
    secondformat(totalSecond) {
      totalSecond = parseInt(totalSecond);
      var minute = parseInt(totalSecond / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      var second = totalSecond % 60;
      if (second.toString().length == 1) {
        second = "0" + second;
      }
      return minute + ":" + second;
    },
    datetime_to_date_minute(datetime) {
      var date = getDate(datetime);
      var hour = date.getHours().toString();
      if (hour.toString().length == 1) {
        hour = "0" + hour;
      }
      var minute = date.getMinutes().toString();
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      if (Math.abs(getDate() - date) < 3600 * 1000) {
        return "刚刚";
      } else if (Math.abs(getDate() - date) < 24 * 3600 * 1000) {
        return (
          parseInt(Math.abs(getDate() - date) / (3600 * 1000)).toString() +
          "小时前"
        );
      } else if (Math.abs(getDate() - date) < 72 * 3600 * 1000) {
        return (
          parseInt(Math.abs(getDate() - date) / (24 * 3600 * 1000)).toString() +
          "天前"
        );
      } else {
        return (
          date.getMonth() + 1 + "-" + date.getDate() + " " + hour + ":" + minute
        );
      }
    }
  },
  mounted() {
    this.msg.product_id = this.$route.query.product_id;
    this.msg.package_id = this.$route.query.package_id;
    this.msg.is_scheme = this.$route.query.is_scheme ? true : false;
    this.init();
    // console.log(this.msg.type);
  },
  components: {
    commentItem
  }
};
</script>
<style lang="less" scoped>
.page-product-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

/** header **/

.product-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.2rem 0.15rem;
  position: relative;
}

.video {
  width: 100%;
  height: 2.11rem;
}

.live_container {
  position: relative;
  width: 100%;
  height: 2.25rem;
}

.live_cover {
  width: 100%;
  height: 2.25rem;
}

.live_detail {
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 0.5rem;
  position: absolute;
  background: rgba(0, 0, 0, 0.5);
  bottom: 0;
  left: 0;
  right: 0;
}

.live_text {
  opacity: 0.8;
  font-size: 0.15rem;
  color: #fff;
}

.seekItem {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  padding-bottom: 0.25rem;
}

.currentPlay {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 0.5rem;
}

.seek_image {
  margin-left: 0.11rem;
  width: 0.09rem;
  height: 0.11rem;
}

.seek_text {
  font-size: 0.13rem;
  color: #030303;
  width: 0.5rem;
}

.seek_name {
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
}

.seek_name_highLight {
  font-size: 0.15rem;
  color: #f5a623;
  opacity: 0.8;
}

.seek_line {
  position: absolute;
  top: 0.25rem;
  left: 0.3rem;
  height: 0.175rem;
  width: 1;
  border: 1px solid #d9d9d9;
}

.exam_count_container {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: absolute;
  right: 0.15rem;
  top: 0.2rem;
}

.exam_count {
  font-size: 0.12rem;
  color: #f5a623;
  letter-spacing: 0;
}

.exam_count_text {
  font-size: 0.05rem;
  color: #8c9095;
  letter-spacing: 0.0025rem;
}

.header-cover {
  // width: 1.8rem;
  // height: 1.8rem;
  // border-radius: 50%;
  // overflow: hidden;
  text-align: center;
  vertical-align: middle;
  img {
    width:100%;
  }
}

.header-title {
  font-size: 0.18rem;
  margin-top: 0.2rem;
  opacity: 0.8;
  color: #030303;
  letter-spacing: 0;
  text-align: center;
}

.header-sub {
  margin-top: 0.05rem;
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0;
  text-align: center;
}

.header-title-video {
  align-self: flex-start;
  font-size: 0.18rem;
  opacity: 0.8;
  color: #030303;
  letter-spacing: 0;
  text-align: left;
}

.header-sub-video {
  align-self: flex-start;
  margin-top: 0.1rem;
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0;
  text-align: left;
}

.audio-container {
  align-self: stretch;
  margin-left: -0.15rem;
  margin-right: -0.15rem;
}

.header-bottom {
  align-self: stretch;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.header-bottom-video {
  align-self: stretch;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.2rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.artical-content {
  align-self: stretch;
  margin-top: 0.3rem;
  margin-bottom: -0.3rem;
}

/** body **/

.product-body-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  height: 0.36rem;
  background: #eee;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0.01rem;
}

.product-body-detail {
  padding: 0.25rem 0.15rem;
  padding-bottom: 0.55rem;
  position: relative;
}

.detail {
  overflow: hidden;
  text-align: justify;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  line-height: 0.3rem;
}

.mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0.55rem;
  background-image: -webkit-linear-gradient(
    top,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 1) 100%
  );
}

.expandBtn {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  height: 0.55rem;
  position: absolute;
  left: 0;
  bottom: 0;
  font-size: 0.12rem;
  color: #f5a623;
  padding-top: 0.1rem;
  box-sizing: border-box;
  background: #fff;
}

.expandBtn:active {
  opacity: 0.5;
}

.comment_write_container {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.comment_write_text {
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.0047rem;
}

.comment_write_image {
  margin-right: 0.05rem;
  width: 0.14rem;
  height: 0.16rem;
}

.comment-wrapper {
  position: relative;
}

.comment-list {
  padding: 0.15rem;
  padding-bottom: 0.55rem;
  position: relative;
  overflow: hidden;
}

.no-comment {
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 0.12rem;
  color: #8c9095;
}

/** footer **/

.product-footer {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  left: 0;
  bottom: 0;
  background: #fff;
  width: 100%;
  height: 0.5rem;
  border-top: 1px solid #f5f5f5;
}

.product-footer-btn {
  font-size: 0.15rem;
  width: 2.5rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
  height: 0.4rem;
  border-radius: 0.05rem;
}

.product-footer-btn:active {
  opacity: 0.5;
}
</style>
