<template>
  <div>
    <h2>이현주</h2>
    <p>취미 : 잠자기</p>
    <p>전공 : 패션디자인</p>
    <p>MBTI : ISTP</p>

    <button @click="router.push('/')">HOME</button><br />
    <router-link to="/">Home</router-link><br />
    <router-link :to="{ name: 'home' }">Home</router-link>
  </div>
</template>
<script>
import { useRouter } from 'vue-router';
export default {
  name: 'MyIntroduce',
  setup() {
    const router = useRouter();
    const originalHome = () => {
      router.push('/');
    };
    return { originalHome, router };
  },
};
</script>
