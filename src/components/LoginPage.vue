<template>
    <div>
        <img class="logo" alt="Vue logo" src="../assets/logo.webp">
        <h1>Logisn</h1>
        <div class="register">
            <input type="email" v-model="email" placeholder="Enter Email">
            <input type="text" v-model="password"  placeholder="Enter Password">
            <Button @click="logini">Connexion</Button>
            <p><router-link to="/sign-up">Sign Up</router-link></p>
        </div>
    </div>
</template>
<script>
import axios from "axios"
export default {
    name :'LoginPage',
    data(){
        return{
            email: "",
            password:"",
        }
    },
    methods:{
        async logini(){
            let result = await axios.get( `http://localhost:3000/users?email=${this.email}&password=${this.password}`)
         
            

            //console.log(result);
            if(result.status==200 && result.data.length>0){
              localStorage.setItem("user-info",JSON.stringify(result.data[0]))  
              this.$router.push({name: 'Home'})
            //   alert("okkko");
            console.log(result);
            }

            else{
// alert("noo");
            }
            console.warn(result);
         
        },
    },


    mounted(){
    let user= localStorage.getItem('user-info');
    if(user){
        this.$router.push({name:'Home'})
    }
}
    

}

</script>
<style>
.register input{
    display: block;
    width:300px;
    height: 40px;
    padding-left: 20px;
    margin-bottom: 30px;
    margin-right: auto;
    margin-left: auto;
    border: 1px solid skyblue;
}
</style>

<!-- 

 <template>
    <div>
      <img class="logo" alt="Vue logo" src="../assets/logo.webp">
      <h1>Login</h1>
      <div class="register">
        <input type="text" v-model="email" placeholder="Enter Email" />
        <input type="password" v-model="password" placeholder="Enter Password" />
        <button @click="logini">Connexion</button>
        <p><router-link to="/sign-up">Sign Up</router-link></p>
      </div>
    </div>
  </template>
  
  <script>
  import axios from "axios";
  
  export default {
    name: "LoginPage",
    data() {
      return {
        email: "",
        password: ""
      };
    },
    methods: {
      async logini() {
        try {
          const result = await axios.get(
            `http://localhost:3000/users?email=${this.email}&password=${this.password}`
          );
  
          if (result.status === 200 && result.data.length > 0) {
            localStorage.setItem("user-info", JSON.stringify(result.data[0]));
            this.$router.push({ name: "Home" });
          } else {
            alert("Email ou mot de passe incorrect !");
          }
        } catch (error) {
          console.error("Erreur lors de la connexion :", error);
          alert("Erreur serveur ou réseau");
        }
      }
    }
  };
  </script>
  
  <style>
  .register input {
    display: block;
    width: 300px;
    height: 40px;
    padding-left: 20px;
    margin-bottom: 30px;
    margin-right: auto;
    margin-left: auto;
    border: 1px solid skyblue;
  }
  </style>
   -->