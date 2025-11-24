<template>
  <div class="app-gradient-bg" style="height: 100vh; padding: 20px;">
    <MainLayout>
      <router-view />
    </MainLayout>
  </div>
</template>

<script setup lang="ts">
import MainLayout from '@/views/MainLayout.vue';
</script>

