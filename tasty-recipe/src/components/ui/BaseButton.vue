<template>
  <button class="btn" :class="customClass" @click="$emit('click')">
    <slot></slot>
  </button>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: "",
  },
});
</script>
