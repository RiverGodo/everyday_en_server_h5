<template>
  <div class="page-column-home-wrap">
       <!-- <van-nav-bar
  title="全部专栏"
  left-arrow
    @click-left="onClickLeft"
/> -->
    <div v-for="(item, index) in columns" :key="index">
      <column-item :item="item" :cssType="1" />
    </div>
  </div>
</template>

<script>
import * as api from '../../../api/data.js';
import ColumnItem from '../../../components/ColumnItem'
export default {
  name: "columnHome",
  data() {
    return {
      columns: [],
      customData: {
        pageSize: 100,
        allLoaded: false,
        pageIndex: 0,
        is_android: true
      }
    };
  },
  methods: {
    init() {
      this.customData.pageIndex = 0;
      this.customData.allLoaded = false;
      this.queryColumns()
        .then(res => {
          this.columns = res.msg
        })
    },
    onClickLeft(){
        this.$router.back()
    },
    // 获取专栏
    queryColumns() {
      return new Promise((resolve, reject) => {
        api
          .getChannelList({
            page_index: this.customData.pageIndex,
            page_size: this.customData.pageSize
          })
          .then(res => {
            console.log(res);
            for (let p = 0; p < res.msg.length; p++) {
                res.msg[p].product_count = res.msg[p].issue
            }
            resolve(res);
          })
          .catch(error => {
            console.log(error);
            reject(error);
          });
      });
    }
  },
  mounted() {
    this.init();
  },
   components: {
    ColumnItem
  }
};
</script>

<style lang="less" scoped>

 /deep/.van-nav-bar .van-icon{
            color: #333333 !important;
    }
</style>
