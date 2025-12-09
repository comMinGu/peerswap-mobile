import { createRouter, createWebHistory } from '@ionic/vue-router';
import TabsPage from '../views/TabsPage.vue';
import HomePage from '../views/tabs/HomePage.vue';
import UploadPage from '../views/tabs/UploadPage.vue';
import ChatPage from '../views/tabs/ChatPage.vue';
import ProfilePage from '../views/tabs/ProfilePage.vue';

const routes = [
  {
    path: '/',
    redirect: '/tabs/home'
  },
  {
    path: '/tabs',
    component: TabsPage,
    children: [
      { path: '', redirect: '/tabs/home' },

      { path: 'home', component: HomePage },
      { path: 'upload', component: UploadPage },
      { path: 'chat', component: ChatPage },
      { path: 'profile', component: ProfilePage }
    ]
  }
];


export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});
