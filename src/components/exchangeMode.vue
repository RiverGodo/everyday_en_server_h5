<template>
  <div>
    <div
      class="exchange-mode"
      v-if="is_show_success"
      @click="handleChooseClose"
    ></div>
    <div class="exchange-mode-content" v-if="is_show_success">
      <img style="width:100%"
        src="https://sfile.tledu100.com/tl-book/wxa/images/exchange-success.png"
      >
      <div class="exchange-title">兑换成功</div>
      <div class="congratulations">恭喜你获得</div>
      <div class="only-credit" v-if="exchange_info.type == 1">
        {{ exchange_info.money == 0 ? "学分" : "学币"
        }}<span>{{
          exchange_info.money == 0 ? exchange_info.point : exchange_info.money
        }}</span
        >{{ exchange_info.money == 0 ? "分" : "元" }}
      </div>
      <div style="text-align:center;" v-if="exchange_info.type == 2">
        <span class="credit-learn" v-if="exchange_info.money != 0"
          >学币{{ exchange_info.money }}元</span
        >
        <span
          v-if="exchange_info.money != 0 && exchange_info.point != 0"
          style="color: #FD6C1E;"
          >、</span
        >
        <span class="credit-learn" v-if="exchange_info.point != 0"
          >学分{{ exchange_info.point }}分</span
        >
        <span v-if="exchange_info.point != 0" style="color:#FD6C1E;">、</span>
        <span class="credit-learn"
          >{{ exchange_info.content_count }}门课程</span
        >
      </div>
      <div v-if="exchange_info.type == 1">
        <div class="icon-left"></div>
        <div class="icon-right"></div>
      </div>
      <div
        class="parent"
        v-if="exchange_info.type == 2 || exchange_info.type == 3"
      >
        <div class="parent-left"></div>
        <div
          class="spot"
          v-for="(item, index) in 30"
          :key="index"
          wx:key="index"
        ></div>
        <div class="parent-right"></div>
      </div>
      <div
        class="exchange-checkbox"
        v-if="
          exchange_info.type == 2 &&
            exchange_info.content_count != exchange_info.options.length
        "
      >
        课程{{ exchange_info.options.length }}选{{
          exchange_info.content_count
        }}
      </div>
      <van-checkbox-group v-model="result" :max="exchange_info.content_count"
        class="radio-group"
        @change="radioChange"
        v-if="exchange_info.type == 2 && !is_show_checkbox"
      >
        <van-checkbox
          class="radio"
          v-for="(item, index) in exchange_info.options"
          :key="index"
          :name="item.related_id"
        >
          <span></span>
          <div>{{
            item.related_name
          }}</div>
        </van-checkbox>
      </van-checkbox-group >
      <van-checkbox-group 
        class="radio-group"
        v-model="result" :max="exchange_info.content_count"
        @change="radioChange"
        v-if="exchange_info.type == 2 && is_show_checkbox"
      >
        <van-checkbox
          class="radio"
          v-for="(item, index) in exchange_info.options"
          :key="index"
          :name="item.related_id"
        >
          <span></span>
          <div>{{
            item.related_name
          }}</div>
        </van-checkbox>
      </van-checkbox-group >
      <button
        class="exchange-income"
        @click="handleIncome"
        v-if="exchange_info.type == 2"
      >
        收入囊中
      </button>
      <!-- <image src='https://sfile.tledu100.com/tl-book/wxa/images/exchange-close.png' class='exchange-close' v-if="{{exchange_info.type == 3}}" @click='handleClose'></image> -->
      <div
        class="radio-group"
        @change="radioChange"
        v-if="exchange_info.type == 3"
      >
        <div
          class="radio"
          v-for="(item, index) in exchange_info.options"
          :key="index"
          :name="item.related_id"
        >
          <!-- <span></span> -->
          <div class="selecteds">
            <img style="width:100%" class="select-img" src="../assets/images/home/selected.png">
          </div>

          <!-- <checkbox value="{{item.related_name}}"  checked="true" /> -->
          <span class="select-desc">{{ item.related_name }}</span>
        </div>
      </div>
      <button
        class="exchange-income"
        @click="handleIncome"
        v-if="exchange_info.type == 3"
      >
        收入囊中
      </button>
      <!-- <image src='https://sfile.tledu100.com/tl-book/wxa/images/exchange-close.png' class='exchange-close' v-if="{{exchange_info.type == 3}}" @click='handleClose'></image> -->
    </div>
  </div>
</template>

<script>
import * as api from "../api/data.js";
export default {
  data() {
    return {
      result:[],
      choose_subject:[]
    };
  },
  props: {
    is_show_success: {
      type: Boolean
    },
    is_show_checkbox:{
      type: Boolean
    },
    exchange_info: {
      type: Object
    },
    code: {
      type: String
    }
  },
  methods: {
    handleChooseClose() {
      this.is_show_success = false;
    },
    radioChange(e) {
     
      
      var choose_subjects = [];
      this.exchange_info.options.forEach(item => {
       this.result.forEach(e_item => {
          if (item.related_id == e_item){
            choose_subjects.push(item);
          }
      })
        // if (Array.isArray(e.detail.value)) {
        //   e.detail.value.forEach(e_item => {
        //     if (item.related_name == e_item) {
        //       choose_subject.push(item);
        //       if (
        //         choose_subject.length > this.data.exchange_info.content_count
        //       ) {
        //         choose_subject.length = this.data.exchange_info.content_count;
        //       }
        //       this.choose_subject = choose_subject
        //     }
        //   });
        // } else {
        //   if (item.related_name == e.detail.value) {
        //     choose_subject.push(item);
        //     this.choose_subject = choose_subject
        //   }
        // }
      });
        //  console.log(choose_subjects);
       this.choose_subject = choose_subjects
    },
    handleIncome() {
      var vm = this
      // console.log(this.choose_subject);
      
      if (this.exchange_info.type == 3) {
        // wx.switchTab({
        //   url: '../myClass/myClass'
        // })
        // wx.showToast({
        //   title: "兑换成功"
        // });
        alert("兑换成功");
        // wx.navigateBack()
        setTimeout(function() {
            // wx.navigateBack();
          vm.handleClose();
        }, 2000);
        // this.setData({
        //   is_show_success: false
        // })
        return;
      }
      api.getExByCode({
        code: this.code,
        bind_content: this.choose_subject
      })
        .then(res => {
          // wx.switchTab({
          //   url: '../myClass/myClass'
          // })
          alert("兑换成功");
          // wx.navigateBack()
          setTimeout(function() {
              // wx.navigateBack();
            vm.handleClose();
          }, 2000);
          // wx.navigateBack()
          // this.setData({
          //   is_show_success: false
          // })
        })
        .catch(error => {
          this.isLoading = false;
          alert(error);
        });
    },
    handleClose() {
      this.$router.back();
    }
  }
};
</script>

<style lang="less" scoped>
/* component/exchangeMode/index.wxss */
/* 兑换成功 */
.exchange-mode {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(3, 3, 3, 0.5);
}

.exchange-mode-content {
  width: 3.08rem;
  box-sizing: border-box;
  background-color: #fff;
  border-radius: 0.1rem;
  padding-bottom: 0.3rem;
  position: absolute;
  left: 0.34rem;
  top: 1.22rem;
  z-index: 20;
}

.exchange-title {
  font-size: 0.26rem;
  color: #ffffff;
  line-height: 0.61rem;
  position: absolute;
  top: 0;
  left: 1.02rem;
}

.exchange-mode-content image {
  width: 100%;
  height: 0.61rem;
}

.congratulations {
  font-size: 0.18rem;
  color: #2b2b2b;
  text-align: center;
  // line-height: 0.15rem;
  padding: 0.15rem 0 0.05rem;
}
.only-credit {
  display: flex;
  align-items: center;
  justify-content: center;
}

.only-credit,
.credit-learn {
  font-size: 0.18rem;
  text-align: center;
  line-height: 0.15rem;
  color: #fd6c1e;
}

.only-credit text {
  font-size: 0.36rem;
}

.icon-left {
  width: 0.14rem;
  height: 0.14rem;
  background-color: #828282;
  border-radius: 50%;
  position: absolute;
  top: 1.1rem;
  left: -0.075rem;
}
.icon-right {
  width: 0.14rem;
  height: 0.14rem;
  background-color: #828282;
  border-radius: 50%;
  position: absolute;
  top: 1.1rem;
  right: -0.075rem;
}
.parent-right,
.parent-left {
  width: 0.14rem;
  height: 0.14rem;
  background-color: #828282;
  border-radius: 50%;
  margin-top: -0.03rem;
}

.parent-left {
  margin-left: -0.17rem;
}

.parent-right {
  margin-right: -0.17rem;
}

.exchange-mode-content .exchange-close {
  width: 0.4rem;
  height: 0.4rem;
  position: absolute;
  bottom: -0.65rem;
  left: 50%;
  margin-left: -0.2rem;
}

.parent {
  padding: 0 0.1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.spot {
  width: 0.05rem;
  height: 0.05rem;
  background-color: #828282;
  border-radius: 50%;
  margin-top: 0.15rem;
  margin-bottom: 0.2rem;
}
/* .parent-left {
  top: 1.52rem;
}

.parent-right {
  top: 1.52rem;
} */

.radio-group {
  font-size: 0.15rem;
  color: #434343;
  letter-spacing: 0;
  line-height: 0.24rem;
  height: 1.6rem;
  overflow: auto;
}

.radio-group .radio {
  display: flex;
  margin: 0 0.26rem;
  margin-bottom: 0.15rem;
  position: relative;
  align-items: center;
}

.radio-group radio {
  margin-right: 0.1rem;
}

.exchange-income {
  display: block;
  margin: 0 auto;
  width: 1.5rem;
  height: 0.38rem;
  border-radius: 1rem;
  border: 1px  solid #00a874;
  background-color: #fff;
  color: #00a874;
  font-size: 0.15rem;
  margin-top: 0.1rem;
}

radio .wx-radio-input {
  border-radius: 50%; /* 圆角 */
  width: 0.16rem; /* 背景的宽 */
  height: 0.16rem; /* 背景的高 */
}
checkbox .wx-checkbox-input {
  border-radius: 50%; /* 圆角 */
  width: 0.16rem; /* 背景的宽 */
  height: 0.16rem; /* 背景的高 */
}

.exchange-checkbox {
  font-size: 0.15rem;
  color: #999999;
  line-height: 0.3rem;
  margin-bottom: 0.1rem;
  margin-left: 0.25rem;
}
/* .radio text {
  width: 0.1rem;
  height: 0.1rem;
  background: #C2C2C2;
  border-radius: 50%;
  position:absolute;
  z-index:100;
  top:0.09rem;
  left:0.04rem;
}

radio {
  background: none;
}


radio .wx-radio-input {
  margin-right: 0.075rem;
  background: none;
  border-radius: 50%;
  box-sizing: border-box;
  position: relative;
}
 
radio .wx-radio-input.wx-radio-input-checked {
  background-color:transparent;
  overflow: hidden;
  box-sizing: border-box;
  border-color:#F97459;
}
 
radio .wx-radio-input.wx-radio-input-checked::before {
  background: #fff;
  border-radius: 50%;
  font-size: 0;
  width: 0.14rem;
  height: 0.14rem;
  position: absolute;
  top:0.07rem;
  left:0.07rem;
  z-index: 999;
} */
checkbox .wx-checkbox-input {
  margin-right: 0.075rem;
  background: #fff;
  border-radius: 50%;
  box-sizing: border-box;
  position: relative;
}

checkbox .wx-checkbox-input.wx-checkbox-input-checked {
  border-color: #f97459;
}

checkbox .wx-checkbox-input.wx-checkbox-input-checked::before {
  background: #f97459;
  border-radius: 50%;
  font-size: 0;
  width: 0.14rem;
  height: 0.14rem;
  position: absolute;
  top: 0.07rem;
  left: 0.07rem;
  z-index: 999;
}

.selecteds {
  width: 0.2rem;
  height: 0.2rem;
  /* border: 0.01rem solid #2B2B2B; */
  /* border-radius: 0.05rem; */
  margin-right: 0.1rem;
  // margin-top: 0.05rem;
}

.selecteds .select-img {
  width: 100%;
  height: 100%;
  text-align: center;
  line-height: 0.25rem;
}

.select-desc {
  width: 2rem;
}
</style>
