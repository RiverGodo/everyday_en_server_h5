<template>
  <div>
    <div class="page-selectcity-wrap">
      <div class="search-wrap">
        <div class="search">
          <div class="search-area">
            <!-- <icon type="search" size="13.6" /> -->
            <input
              confirm-type="search"
              v-model="searchContent"
              placeholder="请输入地区"
              placeholder-class="placeholder"
              bindinput="hanldeInput(searchContent)"
            />
            <img
              class="cancel"
              bindtap="handleResetContent"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/close.png"
            />
          </div>
        </div>
        <div class="search-content-title">地区</div>
      </div>

      <div class="search-result" v-if="isShowSearchResult">
        <div v-if="searchList.length == 0" class="no-data">没有找到内容~~</div>
        <div
          class="search-result-item"
          v-for="(item, index) in searchList"
          :key="index"
          bindtap="citySelectedFromSearch(item.id,item.name)"
        >
          {{ item.name }}
        </div>
      </div>

      <div class="area-list">
        <wxSortPicker  :scrollHeight="scrollHeight" :wxSortPickerData="citys"></wxSortPicker>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import wxSortPicker from "../../../components/wxSortPicker"
export default {
  name: "selectCity",
  data() {
    return {
      scrollHeight: 0,
      citys: [],
      searchContent: "",
      searchList: [],
      isShowSearchResult: false
    };
  },
  mounted() {
    api.getCityList().then(res => {
      this.citys = res.msg
    });
  },
  methods: {
    // 重置
    handleResetContent() {
      this.searchContent = "",
      this.isShowSearchResult = false
    },
    // 获取输入内容
    hanldeInput(value) {
        this.searchContent = value,
        this.isShowSearchResult = value ? true : false
      setTimeout(() => {
        this.searchList = this.citys.filter(
            item => item.name.indexOf(value) >= 0
          )
      }, 500);
    },
    // 处理接受点击返回的文字
    citySelectedFromSearch(id,name) {
      this.city_id = id,
      this.city_name = name
    },
    citySelected(id,name) {
      this.city_id = id,
      this.city_name = name
    },
    setUserInfo(payload) {
      return new Promise((resolve, reject) => {
        api.setUserInfo(payload).then(
          res => {
            // UserManager.setUserInfo(payload);
            resolve();
          },
          error => {
            console.log(error);
            reject(error);
          }
        );
      });
    }
  },
  components:{
      wxSortPicker
  }
};
</script>

<style lang="less" scoped>

.page-selectcity-wrap {
}

.search-wrap {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  width: 100%;
}

.search {
  height: 0.65rem;
  display: flex;
  align-items: center;
  padding: 0.15rem;
  border-bottom: 1px solid #eee;
  background: #fff;
  box-sizing: border-box;
}

.search-area {
  display: flex;
  flex-direction: row;
  align-items: center;
  background: #f5f5f5;
  border-radius: 0.025rem;
  height: 0.35rem;
  flex: 1;
}

.search-content-title {
  height: 0.3rem;
  background: #f6f6f8;
  border-bottom: 1px solid #eee;
  font-size: 0.13rem;
  color: #8c9095;
  letter-spacing: 0.0033rem;
  padding-top: 0.06rem;
  padding-bottom: 0.06rem;
  padding-left: 0.15rem;
  width: 100%;
  box-sizing: border-box;
}

.cancel {
  width: 0.15rem;
  height: 0.15rem;
  margin-right: 0.15rem;
}

.search-result {
  position: absolute;
  background: #eee;
  left: 0;
  top: 0.5rem;
  z-index: 100;
  width: 100%;
  max-height: 2rem;
  overflow: auto;
  box-shadow: 0rem 0.025rem 0.025rem #888;
}

.search-result-item {
  background: #fff;
  font-size: 0.16rem;
  color: #444;
  text-indent: 0.15rem;
   border-top: 1px solid #eee;
  padding-top: 0.1rem;
  padding-bottom: 0.1rem;
  width: 100%;
}

.search-result-item:active {
  background: #eee;
}

.no-data{
  margin:0.1rem 0.15rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0.0041rem;
}

.search-area icon {
  margin-left: 0.1rem;
  margin-right: 0.1rem;
}

.search-area input {
  font-size: 0.13rem;
  letter-spacing: 0.0016rem;
  width: 97%;
}

.placeholder {
  opacity: 0.5;
  font-size: 0.13rem;
  color: #8c9095;
  letter-spacing: 0.0033rem;
}

.area-list {
  margin-top: 0.95rem;
}


</style>
