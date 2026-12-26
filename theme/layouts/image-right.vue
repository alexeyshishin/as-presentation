<script setup lang="ts">
defineProps<{ image: string }>()
</script>

<template>
  <div class="slidev-layout image-right">
    <slot />
    <SideImage :src="image" />
  </div>
</template>
