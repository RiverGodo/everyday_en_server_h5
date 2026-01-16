<template>
  <div>
    <div class="page-mine-wrap">
      <div class="my-header">
        <img
          class="my-banner-img"
          mode="aspectFill"
          src="https://sfile.tledu100.com/daily-english/banner_img/b2a54d70214111ea87e7f94897775c99.jpg"
        />

        <div class="my-avater">
          <img
            class="my-avater-img"
            mode="aspectFill"
            :src="userInfo.avatar_url"
          />
          <img
            v-if="userInfo.is_member"
            class="my-avater-sex"
            mode="aspectFill"
            src="https://sfile.tledu100.com/daily-english/banner_img/aa8433c0215c11ea87e7f94897775c99.png"
          />
        </div>
        <div class="edit-container" @click="gotoEditInfo()">
          <img
            class="edit-icon"
            mode="aspectFill"
            src="https://sfile.tledu100.com/daily-english/banner_img/631a00d0214511ea87e7f94897775c99.png"
          />
          <p class="edit-text">编辑资料</p>
        </div>
      </div>

      <div class="user-name-container">
        <p class="user-name">{{ userInfo.nickname }}</p>
      </div>
      <div class="my-header-content">
        <div class="my-record">
          <div class="my-record-item" @click="gotostudyRecord">
            <p class="my-record-item-count">{{ studyRecord.exercise_count }}</p>
            <p class="my-record-item-text">学习记录</p>
          </div>
          <div class="my-record-item" @click="gotowrongQueBook">
            <p class="my-record-item-count">
              {{ studyRecord.wrong_question_count }}
            </p>
            <p class="my-record-item-text">错题本</p>
          </div>
          <div class="my-record-item" @click="gotoNewWordBook">
            <p class="my-record-item-count">{{ studyRecord.new_word_count }}</p>
            <p class="my-record-item-text">生词本</p>
          </div>
        </div>
      </div>
      <img
        class="member"
        data-page="member"
        v-if="userInfo.is_member"
        @click="changePage('member')"
        src="https://sfile.tledu100.com/daily-english/banner_img/5d5de090215d11ea87e7f94897775c99.png"
      />
      <div class="cellItem" @click="changePage('exchange')">
        <img
          class="leftPng"
          src="https://sfile.tledu100.com/daily-english/banner_img/f73ea7c0214511ea97011dfcc39e53ed.png"
        />
        <p class="midTxt">兑换课程</p>
        <img
          class="rightArrow"
          src="https://sfile.tledu100.com/daily-english/banner_img/2b537ae0214611ea97011dfcc39e53ed.png"
        />
      </div>
      <!-- <button type="primary" size='mini' style='margin-top:0.3rem;margin-bottom:0.6rem;width:2.4rem;height:0.72rem;line-height:0.7rem;background: #ffffff;color: #F5A623;border: 0.01rem solid #F5A623;' bindtap='exchange'>兑换课程</button> -->

      <div class="split"></div>
      <div class="cellItem" data-page="myPackage" @click="changePage('myPackage')">
        <img
          class="leftPng"
          src="https://sfile.tledu100.com/daily-english/banner_img/3908ee70214811ea97011dfcc39e53ed.png"
        />
        <p class="midTxt">我的专栏</p>
        <img
          class="rightArrow"
          src="https://sfile.tledu100.com/daily-english/banner_img/2b537ae0214611ea97011dfcc39e53ed.png"
        />
      </div>
      <div class="cellItem" data-page="myArticle" @click="changePage('myArticle')">
        <img
          class="leftPng"
          src="https://sfile.tledu100.com/daily-english/banner_img/492b7c50214811ea97011dfcc39e53ed.png"
        />
        <p class="midTxt">我的文章</p>
        <img
          class="rightArrow"
          src="https://sfile.tledu100.com/daily-english/banner_img/2b537ae0214611ea97011dfcc39e53ed.png"
        />
      </div>
      <div class="cellItem" data-page="myValueadded" @click="changePage('myValueadded')">
        <img
          class="leftPng"
          src="https://sfile.tledu100.com/daily-english/banner_img/55fe9110214811ea97011dfcc39e53ed.png"
        />
        <p class="midTxt">我的增值</p>
        <img
          class="rightArrow"
          src="https://sfile.tledu100.com/daily-english/banner_img/2b537ae0214611ea97011dfcc39e53ed.png"
        />
      </div>
      <div
        class="cellItem"
        data-page="myCoupon"
        @click="changePage('myCoupon')"
        style="border-bottom: 0.01rem solid #EEEEEE;"
        v-if="userInfo.is_member"
      >
        <img
          class="leftPng"
          src="https://sfile.tledu100.com/daily-english/banner_img/df4d2490217011ea87e7f94897775c99.png"
        />
        <p class="midTxt">我的优惠券</p>
        <img
          class="rightArrow"
          src="https://sfile.tledu100.com/daily-english/banner_img/2b537ae0214611ea97011dfcc39e53ed.png"
        />
      </div>
      <!-- <div class="my-fav-title">我的订阅</div>

  <text class="no_data" v-if="{{packages.length == 0}}">暂无订阅</p>
  
  <column-edit-item bindcancelSubscript="cancelSubscript" wx:key="package_id" wx:for-index="idx" wx:for-item="package" wx:for="{{packages}}" item="{{package}}" /> -->
    </div>
  </div>
</template>

<script>
import * as api from '../../../api/data.js';
export default {
  name: "mine",
  data() {
    return {
      selectedItem: 0,
      userInfo: {},
      studyRecord: {},
      packages: [],
      myPackageList: [],
      myProductList: [],
      myValueAddedBookList: []
    };
  },
  methods: {
    getMyProductList() {
      api.getMyProductList({}).then(res => {
        // 处理课程所属的专栏，只保留一个
        for (let i = 0; i < res.msg.length; i++) {
          if (res.msg[i].packages) {
            res.msg[i].package_id = res.msg[i].packages[0].package_id;
            res.msg[i].package_name = res.msg[i].packages[0].package_name;
            res.msg[i].package_type =
              res.msg[i].packages[0].package_category_name;
          } else {
            res.msg[i].package_id = 0;
            res.msg[i].package_name = "";
            res.msg[i].package_type = "";
          }
        }

        this.myProductList = res.msg;
      });
    },
    changePage(types){
      this.$router.push({
        name:types
      })
    },
    gotoEditInfo(){
      this.$router.push({
        name:"userInfoEdit"
      })
    },
    gotowrongQueBook(){
      this.$router.push({
        name:"wrongQuestionBook"
      })
    },
    gotoNewWordBook(){
      this.$router.push({
        name:"newWordBook"
      })
    },
    gotostudyRecord(){
      this.$router.push({
        name:"studyRecord"
      })
    }
  },
  mounted() {
    Promise.all([
      api.getUserInfo(),
      api.getSubscribeList(),
      api.getStudyRecordList()
    ]).then(values => {
      (this.userInfo = values[0].msg),
        (this.packages = values[1].msg),
        (this.studyRecord = values[2].msg);
    }),
      this.getMyProductList();
  }
};
</script>

<style lang="less" scoped>

    .page-mine-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.my-header {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background: #fff;
}

.my-banner-img {
  width: 100vw;
  height: 40vw;
}

.my-avater {
  position: absolute;
  width: 0.8rem;
  height: 0.8rem;
  top: 8vw;
  left: 50%;
  margin-left: -0.4rem;
}

.my-avater-img {
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  border: 0.02rem solid #fff;
  background-color: #fff;
  box-sizing: border-box;
}

.my-avater-sex {
  width: 0.16rem;
  height: 0.16rem;
  position: absolute;
  right: 0rem;
  bottom: 0rem;
}

.user-name-container {
  position: absolute;
  top: 31vw;
  left: 0rem;
  right: 0rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.edit-container {
  position: absolute;
  right: 0.1rem;
  top:0.1rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  align-self: flex-end;
  color: #fff;
}
.edit-icon {
  width: 0.12rem;
  height: 0.12rem;
  margin-right: 0.05rem;
}

.edit-text {
  color: #fff;
  font-size: 0.12rem;
  letter-spacing: 0;
}
.user-name {
  opacity: 0.8;
  font-size: 0.16rem;
  color: #fff;
  letter-spacing: 0.008rem;
}

.my-header-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.1rem 0.1rem 0.3rem 0.05rem;
}

.member{
  margin: 0rem auto;
  margin-bottom: 0.2rem;
  width: 3.2rem;
  height: 0.4rem;
}

.cellItem{
  padding-left:0.2rem ;
  height: 0.46rem;
  display: flex;
  align-items: center;
  border-top: 0.01rem solid #EEEEEE;
}
.cellItem:last-child{
  border-bottom: 0.01rem solid #EEEEEE;
}
.cellItem .leftPng{
  width: 0.2rem;
  // height: 0.14rem;
}
.cellItem .midTxt{
  font-size: 0.15rem;
  color: #030303;
  padding-left:0.2rem ;
}
.cellItem .rightArrow{
  width: 0.08rem;
  height: 0.125rem;
  margin-left:auto;
  margin-right:0.15rem;
}



.my-record {
  display: flex;
  justify-content: center;
  flex-direction: row;
  margin-top: 0.15rem;
  height: 0.3rem;
}

.my-record-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  width: 1.15rem;
  border-right: 0.01rem solid #f5f5f5;
}

.my-record-item:last-child {
  border-right: 0;
}

.my-record-item-count {
  margin-top: -0.075rem;
  opacity: 0.8;
  font-size: 0.2rem;
  color: #030303;
  letter-spacing: 0;
}

.my-record-item-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  margin-top: 0.075rem;
}

.split {
  background: #f6f6f8;
  height: 0.1rem;
  border-bottom: 0.01rem solid #eee;
  border-top: 0.01rem solid #eee;
}

.my-content {
  height: 0.5rem;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: stretch;
  border-bottom: 0.01rem solid #f5f5f5;
}

.selected {
  display: flex;
  flex-direction: row;
  align-items: center;
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
  border-bottom: 0.02rem solid #f5a623;
}

.no-selected {
  display: flex;
  flex-direction: row;
  align-items: center;
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0;
}

.my-fav-title {
  padding-top: 0.2rem;
  padding-bottom: 0.1rem;
  padding-left: 0.15rem;
  border-bottom: 0.01rem solid #f5f5f5;
  opacity: 0.8;
  color: #030303;
  letter-spacing: 0;
  font-size: 0.15rem;
}

.no_data {
  margin-top: 0.4rem;
  text-align: center;
  font-size: 0.12rem;
  color: #8c9095;
  letter-spacing: 0;
}


</style>
