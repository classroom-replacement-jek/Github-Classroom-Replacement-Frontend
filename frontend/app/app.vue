<template>
  <nuxt-layout :name="layoutName">
    <nuxt-page></nuxt-page>
  </nuxt-layout>
</template>

<script setup lang="ts">
const route = useRoute()
const layoutName = computed(() => {
  if (route.path === '/' || route.path === '/auth') return 'default'
  return 'user-bar'
})
</script>