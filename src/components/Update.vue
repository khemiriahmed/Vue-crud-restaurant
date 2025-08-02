<template>
    <Header/>
    <h1>Hello Ahmed</h1>

    
    <form>
        <div class="add">
            <input type="text" placeholder="Enter name" name="" v-model="restaurant.name"/>
            <input type="text" placeholder="Enter address" name="" v-model="restaurant.address"/>
            <input type="text" placeholder="Enter contact" name="" v-model="restaurant.contact"/>
           <button v-on:click="UpdateRestaurant" type="button">Update Restaurant</button>
        </div>
    </form>
</template>



<script>
import Header from './Header.vue'
import axios from 'axios'
export default {
    name: 'Update',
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
    async UpdateRestaurant(){
        
       const result =  await axios.put("http://localhost:3000/restaurant/"+this.$route.params.id,{name:this.restaurant.name,
            contact:this.restaurant.contact,
            address:this.restaurant.address}
            );
           
            
            if(result.status==200){           
              this.$router.push({name: 'Home'})
            }
           
            console.log(result);
    }
  },

async mounted(){
    let user= localStorage.getItem('user-info');
    if(!user){
        this.$router.push({name:'SignUp'})
    }
    //console.warn(this.$route.params.id);
    const result = await axios.get('http://localhost:3000/restaurant/'+this.$route.params.id);
     this.restaurant=result.data
     console.warn(result.data)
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