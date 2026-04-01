import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/pages/Home.vue';
import About from '@/pages/About.vue';
import Members from '@/pages/Members.vue';
import MemberInfo from '@/pages/MemberInfo.vue';
import Videos from '@/pages/Videos.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    //요청주소 경로(path)하나 당, 컴포넌트 하나 설졍, {path:'경로', component:렌더링할 컴포넌트 이름}
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/members', name: 'Members', component: Members },
    { path: '/members/:id', name: 'members/id', component: MemberInfo },
    { path: '/videos', component: Videos },
  ],
});

export default router;
