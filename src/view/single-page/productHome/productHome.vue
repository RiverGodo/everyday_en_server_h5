<template>
  <div class="page-column-home-wrap">
      <!-- <van-nav-bar
  title="全部文章"
  left-arrow
    @click-left="onClickLeft"
/> -->
    <product-item
      v-for="(item, index) in products"
      :key="index"
      :item="item"
      :isShowTag="true"
      :canClick="true"
      :newcssType="1"
    />
  </div>
</template>

<script>
import ProductItem from "../../../components/ProductItem";
import * as api from '../../../api/data.js';
export default {
  name: "productHome",
  data() {
    return {
      products: [],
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
        .then((res)=> {
          this.products = res.msg
        })
    },
    onClickLeft(){
        this.$router.back()
    },
    // 获取文章
    queryColumns() {
      return new Promise((resolve, reject) => {
        api
          .getProductList({
            page_index: this.customData.pageIndex,
            page_size: this.customData.pageSize
          })
          .then(res => {
            for (let i = 0; i < res.msg.length; i++) {
                if (res.msg[i].packages) {
                res.msg[i].package_id = res.msg[i].packages[0].package_id;
                res.msg[i].package_name = res.msg[i].packages[0].package_name;
                res.msg[i].package_type = res.msg[i].packages[0].package_category_name;
              } else {
                res.msg[i].package_id = 0;
                res.msg[i].package_name = "";
                res.msg[i].package_type = "";
              }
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
    ProductItem
  }
};
</script>

<style lang="less" scoped>

    /deep/.van-nav-bar .van-icon{
            color: #333333 !important;
    }

</style>
