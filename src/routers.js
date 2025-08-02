import { createRouter, createWebHistory } from 'vue-router';
import Home from './components/HomePage.vue';
import Login from './components/LoginPage.vue';
import SignUp from './components/SignUp.vue';
import Add from './components/Add.vue';
import Update from './components/Update.vue';

const routes = [
    
    {
        path: '/login',
        name: 'Login',
        component: Login
      },
    {
        path: '/',
        name: 'Home',
        component: Home
      },
  {
    path: '/sign-up',
    name: 'SignUp',
    component: SignUp
  },
  {
    path: '/add',
    name: 'Add',
    component: Add
  },
  {
    path: '/update/:id',
    name: 'Update',
    component: Update
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;