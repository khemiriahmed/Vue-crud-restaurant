<template>
    <div>
        <img class="logo" alt="Vue logo" src="../assets/logo.webp">
        <h1>Sign Up</h1>
        <div class="register">
            <input type="text" v-model="name" placeholder="Enter Name">
            <input type="text" v-model="email" placeholder="Enter Email">
            <input type="text" v-model="password" placeholder="Enter Password">
            <Button v-on:click="signUp">Sign up</Button>
            <p><router-link to="/login">Login</router-link></p>
        </div>

    </div>

</template>
<script>
import axios from "axios"
export default {
    name :'SignUp',
    data(){
        return{
            name:"",
            email: "",
            password:"",
        }
    },
    methods:{
        async signUp(){
            let result = await axios.post("http://localhost:3000/users",{email:this.email,
            password:this.password,
            name:this.name}
            );
            console.warn("SignUp", "Name:  "+this.name,"Email:  "+this.email,"Password:  "+this.password);
            console.log(result);
            if(result.status==201){
              localStorage.setItem("user-info",JSON.stringify(result.data))  
              this.$router.push({name: 'Home'})
            }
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

