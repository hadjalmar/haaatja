<script setup>
import { Getflowers } from './flowers';
</script>
<script>
    export default{
        name:"FlowersManager",
        data(){
            return{
                flowers:[
                ],
                newFlowers:{
                    name: "",
                    color: "",
                    image:"",
                    isAngiosperm:false,
                }
            }
        },
        mounted(){
            this.loadFlowers();
        },
        methods:{
            async loadFlowers(){
                this.flowers = await  Getflowers()
            },
            async PostFlowers(){

            }
        },
        computed:{
            CAlculatedAngi(){
                let changeangio = 0;
                for (let index = 0; index < this.flowers.length; index++) {
                    if(this.flowers[i].isAngiosperm === true) changeangio++;
                    
                }
                return changeangio;
            },
            allflowersCount(){
                return this.flowers.length
            }
        }
    }
</script>
<template>

</template>