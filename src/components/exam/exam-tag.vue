<template>
  <div class="exam-tag-wrap">
    <div class="tag-title">{{tag.tag_title}}</div>
    <div class="tag-content">{{tag.tag_content}}</div>
  </div>
</template>

<script>
export default {
  props:{
    tag: {
      type: Object,
      value: {
        tag_title: '一、听力',
        tag_content: 'In this section, you will hear 10 short conversations'
      },
    },
  }
};
</script>

<style lang="less" scoped>
/* components/examTag/examTag.wxss */

.exam-tag-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  // height: 100%;
  padding: 0 0.15rem;
}

.tag-title {
  margin-top: -1rem;
  border-left: 0.02rem solid #f5a623;
  padding-left: 0.15rem;
  color: #030303;
  font-size: 0.18rem;
}

.tag-content{
  margin-left: 0.15rem;
  margin-top: 0.2rem;
  font-size: 0.16rem;
  color: #8C9095;
  letter-spacing: 0;
  line-height: 0.25rem;
}

</style>