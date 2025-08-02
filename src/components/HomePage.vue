<template>
    <Header/>
    <h1>Hello {{name}} Welcome on Home page</h1>
    <table>
        <thead>
          <th>id</th>
          <th>Nom</th>
          <th>Adress</th>
          <th>Contact</th>
          <th>Action</th>
          <th>Delete</th>
        </thead>
        <tbody>
            <tr v-for="item in restaurant" :key="item.id">
           <td>{{item.id}}</td>
           <td>{{item.name}}</td>
           <td>{{item.address}}</td>
           <td>{{item.contact}}</td>
           <td> <router-link :to="'/update/'+item.id">Update</router-link></td>
           <td> <button @click="DeleteRestaurant(item.id)">Delete</button></td>
        </tr>
        </tbody>
     
    </table>

</template>

<style scoped>
table ,td,tr{
    border: 1px solid #000;
    
}
td,th{
    padding: 20px;
}
</style>


<script>
import Header from './Header.vue'
import axios from "axios";
export default {
    name: 'HomePage',
    data(){
        return{
            name:'',
            restaurant:[],
        }
    },
    components: {
    Header
  },


  methods:{
    async DeleteRestaurant(id){
        let result =  await axios.delete("http://localhost:3000/restaurant/"+id);
        console.warn(result);
        if(result.status==200){           
             this.loadData();
            }
    },
    async loadData(){
        let user= localStorage.getItem('user-info');
  
  if(!user){
      this.$router.push({name:'SignUp'})
  }
  else{
      this.name=JSON.parse(user).name;
  }
  let result= await axios.get("http://localhost:3000/restaurant");
  // console.log(result);
  // console.warn(result);
  this.restaurant=result.data;
    }
  },


async mounted(){
    this.loadData();
}

};

</script>