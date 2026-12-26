<script setup lang="ts">
defineProps<{ image: string }>()
</script>

<template>
  <div class="slidev-layout image-left">
    <slot />
    <SideImage :src="image" />
  </div>
</template>
