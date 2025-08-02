<template>
    <Header/>
    <h1>Hello {{name}} Welcome to page add restaurant</h1>

    <form>
        <div class="add">
            <input type="text" placeholder="Enter name" name="" v-model="restaurant.name"/>
            <input type="text" placeholder="Enter address" name="" v-model="restaurant.address"/>
            <input type="text" placeholder="Enter contact" name="" v-model="restaurant.contact"/>
           <button v-on:click="AddRestaurant" type="button">Add new Restaurant</button>
        </div>
    </form>
</template>



<script>
import Header from './Header.vue'
import axios from 'axios';
export default {
    name: 'Add',
    components: {
    Header
  },
  data(){
    return{
        restaurant:{
            name:'',
            address:'',
            contact:''
        }

    }
  },

methods:{
   async  AddRestaurant(){
       // console.warn(this.restaurant);

       const result =  await axios.post("http://localhost:3000/restaurant",{name:this.restaurant.name,
            contact:this.restaurant.contact,
            address:this.restaurant.address}
            );
           
            
            if(result.status==201){
                alert("erere")
           
              this.$router.push({name: 'Home'})
            }
           
            console.log(result);
        },
    }


};

</script>

<style scoped>
.add input{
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