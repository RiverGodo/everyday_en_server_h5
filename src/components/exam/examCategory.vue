<template>
  <div class="exam-category-wrap">
    <span class="exam-title">{{exam.exam_title}}</span>
    <div class="exam-info">本试卷难度{{exam.level}}分，总分{{exam.total_score}}分</div>
    <div class="exam-category-container">
      <div class="exam-category-title">共分为{{exam.categorys.length}}部分：</div>
      <div
        class="exam-category-item"
        v-for="(category,idx) in exam.categorys"
        :key="idx"
      >
        <span class="exam-category-item-name">{{category.category_title}}</span>
        <span class="exam-category-item-score">{{category.score}}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props:{
    exam: {
      type: Object,
      value: {
        exam_title: '2017年普通高等学校招生全国统一考试北京卷',
        level: '4.6',
        total_score: 150,
        categorys: [
          {
            category_id: 1,
            category_title: '听力题',
            score: 40,
          },
          {
            category_id: 2,
            category_title: '填空题',
            score: 40,
          },
          {
            category_id: 3,
            category_title: '解答题',
            score: 70,
          },
        ]
      },
    },
  }
};
</script>

<style lang="less" scoped>
/* components/examCategory/examCategory.wxss */

.exam-category-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 0.4rem 0.25rem;
}

.exam-title {
  text-align: center;
  font-size: 0.2rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.36rem;
}

.exam-info {
  margin-top: 0.5rem;
  border-left: 0.02rem solid #f5a623;
  padding-left: 0.15rem;
  font-size: 0.18rem;
  color: #030303;
  letter-spacing: 0;
}

.exam-category-container {
  margin-left: 0.17rem;
  margin-top: 0.2rem;
}

.exam-category-title{
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0;
  margin-bottom: 0.2rem;
}

.exam-category-item {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.1rem;
}

.exam-category-item-name {
  font-size: 0.16rem;
  color: #8c9095;
  letter-spacing: 0;
}

.exam-category-item-score {
  font-size: 0.16rem;
  color: #8c9095;
  letter-spacing: 0;
}

</style>