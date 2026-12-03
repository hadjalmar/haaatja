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
        }
    }
</script>
<template></template>