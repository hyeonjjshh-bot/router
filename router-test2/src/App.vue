<template>
  <div class="container">
    <Header />
    <router-view></router-view>
  </div>
</template>
<script>
import Header from '@/components/Header.vue'; //@는 src폴더를 가리킴
export default {
  name: 'App',
  components: { Header },
};
</script>
<style>
.container {
  text-align: center;
  margin-top: 10px;
}
</style>
