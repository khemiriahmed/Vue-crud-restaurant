<template>
    <nav class="navbar">
      <ul>
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/add">Add Restaurant</router-link></li>
        <li><a to="" v-on:click="LogOut">Logout</a></li>
      </ul>
    </nav>
  </template>
  
  <script>
  export default {
    name: 'Header',

    methods:{
      LogOut(){
        localStorage.clear();
        this.$router.push({name:'Login'});
      }
    },
  }
  </script>
  
  <style scoped>
  .navbar {
    background-color: #333;
    padding: 10px;
  }
  ul {
    list-style: none;
    display: flex;
    margin: 0;
    padding: 0;
  }
  li {
    margin-right: 20px;
  }
  a {
    color: white;
    text-decoration: none;
    font-weight: bold;
  }
  a:hover {
    text-decoration: underline;
  }
  </style>
  