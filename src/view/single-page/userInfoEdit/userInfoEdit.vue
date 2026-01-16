<template>
  <div>
    <div class="page-userinfo-wrap">
      <!-- <van-uploader style="    width: 100%" :after-read="afterRead" > -->
             <div
        class="cell cell-avator"
        style="margin-top: 0.4rem"
        @click="takeAvatar"
      >
        <div class="cell-label">
          头像
        </div>
        <img class="avator" @click="takePicture()" mode="aspectFill" :src="userInfo.avatar_url" />
        <!-- <input type="file" id="logimg" accept="*/*"  @change="afterRead" /> -->
        <img
          mode="aspectFit"
          class="cell-arrow"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/next.png"
        />
      </div>
        <!-- </van-uploader> -->
     
      <div class="cell" @click="gotoEditNick">
        <div class="cell-label">
          昵称
        </div>
        <div class="cell-value">
          {{ userInfo.nickname }}
        </div>
        <img
          mode="aspectFit"
          class="cell-arrow"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/next.png"
        />
      </div>
      <div @click="gotoBindPhone">
        <div class="cell">
          <div class="cell-label">
            手机号
          </div>
          <div class="cell-value">
            {{ userInfo.phone ? userInfo.phone : "未绑定" }}
          </div>
        </div>
      </div>
       <van-cell class="cell" style="margin-top: 0.4rem" is-link @click="selectGrade">
        <div class="cell-label">
          学习阶段
        </div>
        <div style="right:0" class="cell-value">
          {{ userInfo.grade_id == 10 ? "初中" : "高中" }}
        </div>
      </van-cell>
      <!-- <div class="cell" style="margin-top: 0.4rem" @click="selectGrade">
        <div class="cell-label">
          学习阶段
        </div>
        <div class="cell-value">
          {{ userInfo.grade_id == 10 ? "初中" : "高中" }}
        </div>
        <img
          mode="aspectFit"
          class="cell-arrow"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/next.png"
        />
      </div> -->
      <!-- <div class="cell" @click="selectCity"> -->
      <van-cell is-link @click="selectCity">
        <div class="cell-label">
          {{ userInfo.grade_id == 10 ? "中考时间" : "高考时间" }}
        </div>
        <div style="right:0" class="cell-value">
          {{ userInfo.examination_year }}
        </div>
        <!-- <img
          mode="aspectFit"
          class="cell-arrow"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/next.png"
        /> -->
      </van-cell>

      <!-- </div> -->
      <van-cell class="cell" is-link @click="goArea">
      <!-- <div class="cell" @click="goArea"> -->
        <div class="cell-label">
          所在地区
        </div>
        <div style="right:0" class="cell-value">
          {{ userInfo.city_name }}
        </div>
      <!-- </div> -->
      </van-cell>
    </div>
     <van-popup position="bottom" :style="{ height: '30%' }" v-model="showGrade"
      ><van-picker show-toolbar :default-index="this.userInfo.grade_id == 10 ? 0:1" @cancel="showGrade = false" @confirm="showGrade = false" :columns="grads"  @change="onChangeGrade"
    /></van-popup>
    <van-popup position="bottom" :style="{ height: '30%' }" v-model="show"
      ><van-picker show-toolbar :default-index="yearindex" @cancel="show = false" @confirm="show = false" :columns="years"  @change="onChange"
    /></van-popup>
    <van-popup position="bottom" :style="{ height: '30%' }" v-model="showArea"
      ><van-picker show-toolbar :default-index="cityindex" @cancel="showArea = false" @confirm="showArea = false" :columns="citys"  @change="onChangeArea"
    /></van-popup>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import * as ali from "../../../api/alioss.js"
import * as wxLog from "../../../api/wxapi.js"
import Cookies from 'js-cookie'
import axios from "axios"
export default {
  name: "userInfoEdit",
  data() {
    return {
      userInfo: {},
      years: [],
      show: false,
      showGrade:false,
      showArea:false,
      grads:[
        '初中', '高中'
      ],
      citys:[],
      yearindex:0,
      cityindex:0
    };
  },
  methods: {
    takePicture(){
       var vm = this
       setTimeout(() => {
         wx.ready(function(){
          vm.wxUpload()
        })
       }, 400);
    },
    wxUpload(){
      var vm = this
      console.log(1);
       wx.chooseImage({
        count: 1,
        needResult: 1,
        sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有  
        sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有  
        success: function (res) {
          console.log(2);
          var localIds = res.localIds; // 返回选定照片的本地ID列表，localId可以作为img标签的src属性显示图片
          wx.getLocalImgData({
            localId: localIds[0],
            success: function (res) {
              console.log(3);
              var localData = res.localData;
              var u = navigator.userAgent;
              var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)
              if (isiOS) {
                //是ios直接使用
                localData = localData.replace('data:image/jgp', 'data:image/jpeg')
              } else {
                localData = localData.replace(/\r|\n/g, '').replace('data:image/jgp', 'data:image/jpeg')
                //第一个替换的是换行符，第二个替换的是图片类型，因为在IOS机上测试时看到它的图片类型时jgp，
                localData = "data:image/jpg;base64," + localData;
              }
              let file = null
              let blob = vm.dataURLtoBlob(localData)
              vm.blobToFile(blob,"11.png")
              file = vm.blobToFile(blob,"11.png")
              vm.afterRead(file)
            },
            fail: function (res) {
              console.log("进入失败", res)
            }
          });
        },
        fail: function (res) {
          alert(JSON.stringify(res))
        }
      });
    },
    dataURLtoBlob(dataurl) {
      var arr = dataurl.split(','),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], {
        type: mime
      });
    },
        //将blob转换为file
     blobToFile(theBlob, fileName) {
      theBlob.lastModifiedDate = new Date();
      theBlob.name = fileName;
      return theBlob;
    },
     afterRead(file) {
        // let file=document.getElementById('logimg').files[0];
        console.log(file)
        let payloads = {}
        let date = new Date()
        date = date.toGMTString();
        payloads.content_type = file.type
        payloads.bucket = 'everyday-en',
        payloads.dir = 'header_image',
        payloads.filename = file.name,
        payloads.ext = "png"
        payloads.date = date,
        payloads.type = "post"
        console.log(payloads)
       ali.getOssSign(payloads).then(sign_data => {
         if (sign_data.res_code == 1) {
          //  console.log(sign_data);
           console.log(sign_data)
           const formData = new FormData();
           formData.append("key", sign_data.msg.filename);
           formData.append("OSSAccessKeyId", sign_data.msg.accessKeyID);
           formData.append("success_action_status", "200");
           formData.append("signature", sign_data.msg.sign);
           formData.append("policy", sign_data.msg.policyBase64);
           formData.append("file", file);
          //  console.log(formData.get('OSSAccessKeyId'));
           ali.uploadToAliyun('http://everyday-en.oss-cn-beijing.aliyuncs.com/', formData).then(res => {
             console.log(res)
            //  console.log(res);
              if (res.status == 200) {
                
                this.userInfo.avatar_url = 'http://everyday-en.oss-cn-beijing.aliyuncs.com/' + sign_data.msg.filename 
                // console.log(this.userInfo.avatar_url);
                api.setUserInfo({avatar_url: this.userInfo.avatar_url}).then(res2 => {
                    // alert('设置成功')
                    console.log(res2)
                })
              }
            });
         }else{
           alert('上传失败')
         }
         
       })
      // 此时可以自行将文件上传至服务器
      //       export function getOssSign(config) {
      //     return api.post('ali_oss/get_sign', {
      //         content_type: config.content_type,
      //         date: config.date,
      //         bucket: config.bucket,
      //         dir: config.dir,
      //         filename: config.filename,
      //         type: config.type
      //     });
      // }
     
      // this.setUserInfo({avatar_url:file.content})
    },
    wxObj (obj) {  
        //微信签名
        wxLog.wxlog(location.href).then(res => {
          console.log(res);
          wx.config({
            debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
            appId: res.data.app_id, // 必填，公众号的唯一标识
            timestamp: res.data.timestamp, // 必填，生成签名的时间戳
            nonceStr: res.data.nonceStr, // 必填，生成签名的随机串
            signature: res.data.sign, // 必填，签名
            jsApiList: [
            'chooseImage',
            'uploadImage',
            'getLocalImgData',
            'downloadImage' ] // 必填，需要使用的JS接口列表
          });
 
        })
      },
    onCancelShow(){      
      this.show = false
    },
    goArea() {
      // this.$router.push({
      //   name: "selectCity"
      // });
      this.showArea = true
    },
    gotoEditNick() {
      this.$router.push({
        name: "editNickName"
      });
    },
    gotoBindPhone() {
      this.$router.push({
        name: "bindPhone"
      });
    },
    takeAvatar() {
      
    },
    selectGrade() {
      let grades = ['初中', '高中'];
      this.showGrade = true
    },
    selectCity() {
      this.show = true;
      // console.log(this.years);
    },
    setUserInfo(payload) {
      api.setUserInfo(payload).then(
        res => {
          this.setUserInfos(payload);
        },
        error => {
          console.log(error);
        }
      );
    },
    setUserInfos(_userInfo) {
      if (this.userInfo) {
        for (let propName in _userInfo) {
          this.userInfo[propName] = _userInfo[propName];
        }
      } else {
        this.userInfo = _userInfo;
      }
    },
    onChange(picker, value, index) {
      this.userInfo.examination_year = value
      api.setUserInfo({examination_year: this.userInfo.examination_year}).then(res => {
          // alert('设置成功')
      })
    },
    onChangeGrade(picker, value, index){
      if (value == "高中") {
        this.userInfo.grade_id = 9
      }else{
        this.userInfo.grade_id = 10
      }
      api.setUserInfo({grade_id: this.userInfo.grade_id}).then(res => {
          // alert('设置成功')
      })
    },
    onChangeArea(picker, value, index){
      this.userInfo.city_name = value.name
      this.userInfo.city_id = value.city_id
      api.setUserInfo({city_id: this.userInfo.city_id,city_name:this.userInfo.city_name}).then(res => {
          // alert('设置成功')
      })
    }
  },
  created() {
    this.wxObj()
    // this.takePicture()
  },
  mounted() {
    let date = new Date();
    this.years = [
      date.getFullYear().toString(),
      (date.getFullYear() + 1).toString(),
      (date.getFullYear() + 2).toString(),
      (date.getFullYear() + 3).toString()
    ];
    api.getUserInfo().then(res => {
      this.userInfo = res.msg;
      for (let i = 0; i < this.years.length; i++) {
        if (this.userInfo.examination_year == this.years[i]) {
          this.yearindex = i
        }
      }
       api.getCityList().then(res => {
       for (let i = 0; i < res.msg.length; i++) {
         res.msg[i].text = res.msg[i].name
       }
      this.citys = res.msg
      for (let p = 0; p < this.citys.length; p++) {
        if (this.userInfo.city_name == this.citys[p].name) {
          this.cityindex = p
        }
      }
    });
    });
   
  }
};
</script>

<style lang="less" scoped>
.page-userinfo-wrap {
  background-color: #f6f6f8;
  overflow: hidden;
  height: 100vh;
}

/** cell **/
.cell {
  display: flex;
  flex-direction: row;
  align-items: center;
  background: #fff;
  padding-top: 0.14rem;
  padding-bottom: 0.14rem;
  padding-left: 0.15rem;
   border-top: 1px solid #eeeeee;
  border-bottom: 1px solid #eeeeee;
  margin-top: -0.005rem;
  position: relative;
  box-sizing: border-box;
}

.cell-label {
  opacity: 0.8;
  font-size: 0.16rem;
  color: #000;
  letter-spacing: 0;
}

.cell-arrow {
  width: 0.16rem;
  height: 0.15rem;
  position: absolute;
  right: 0.15rem;
}

.cell-avator {
  height: 0.7rem;
  position: relative;
}

.avator {
  position: absolute;
  right: 0.4rem;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 0.05rem;
  vertical-align: bottom;
  border: 1px  solid #b2b2b2;
}

.cell-value {
  position: absolute;
  right: 0.4rem;
  font-size: 0.16rem;
  color: #8c9095;
  letter-spacing: 0;
}

.cell:active {
  background: #d9d9d9;
}
/deep/ .van-cell__value{
  display: flex;
}
/deep/ .van-uploader__input-wrapper{
  width: 100%;
}
</style>
