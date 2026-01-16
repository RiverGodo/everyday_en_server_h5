<template>
  <div>
    <my-value-added-item
      v-for="(item, index) in myValueAddedBookList"
      :key="index"
      :item="item"
    ></my-value-added-item>
    <p class="tip" v-if="myValueAddedBookList.length == 0">暂无相关内容</p>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import myValueAddedItem from "../../../components/myValueAddedItem";
export default {
  name: "myValueadded",
  data() {
    return {
      myValueAddedBookList: []
    };
  },
  mounted() {
    this.getMyValueAddedBookList();
    // this.myValueAddedBookList = [{"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020},
    // {"id":3879,"title":"高考英语题源阅读—阅读理解题型突破（含七选五）","description":"<p><img src=\"https://sfile.tledu100.com/tl-book/article_img/782533709e3511e9b9ff533347aba72b.jpg\"></p>","img_url":"https://sfile.tledu100.com/tl-book/cover_img/5f91c2e0fc4211e987e7f94897775c99.jpg","subject_id":3,"grade_id":9,"author":"tl100_book","publishing_company":"","publishing_time":"1899-12-31T15:54:17.000Z","version_years":2020}
    // ]
  },
  methods: {
    // 获取兑换过增值服务的图书列表
    getMyValueAddedBookList() {
      api
        .getMyValueAddedBooks({
          page_size: 100
        })
        .then(res => {
        //   console.log(res);
          this.myValueAddedBookList = res.data.rows;
        });
    }
  },
  components: {
    myValueAddedItem
  }
};
</script>

<style lang="less" scoped>

    /* pages/myValueadded/myValueadded.wxss */
.tip{
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  font-size: 0.15rem;
}

</style>
