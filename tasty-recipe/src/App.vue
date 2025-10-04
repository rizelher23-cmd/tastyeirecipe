<script setup>
import WebHeader from "./components/header/WebHeader.vue";
import WebFooter from "./components/footer/WebFooter.vue";
</script>

<template>

<div class="full">
  
      <WebHeader />
   
     
      <router-view/>
       <WebFooter />
</div>
  
   

</template>

<style>
.full{
  width: 100vw;
  padding: 0;
  margin: 0;
 
}
body{
    padding: 0;
  margin: 0;
}
#app{
    padding: 0;
  margin: 0;
}

</style>