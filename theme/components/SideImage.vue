<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

defineProps<{ src: string }>()
</script>

<template>
  <div class="as-side-image">
    <img :src="resolveAssetUrl(src)" alt="">
  </div>
</template>

<style>
.as-side-image {
  position: absolute;
  top: 140px;
  top: max(140px, calc(anchor(--as-title bottom, 0px) + 12px));
  bottom: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 340px;
}

.slidev-layout.image-center .as-side-image {
  top: 56px;
}

.slidev-layout .as-side-image img {
  max-width: 100%;
  max-height: 100%;
  border-radius: 20px;
}

.slidev-layout.image-right,
.slidev-layout.image-left {
  anchor-scope: --as-title;
}

.slidev-layout.image-right {
  padding-right: 426px;
}

.slidev-layout.image-left {
  padding-left: 430px;
}

.slidev-layout.image-right > h1 {
  margin-right: -372px;
}

.slidev-layout.image-left > h1 {
  margin-left: -372px;
}

.image-right .as-side-image {
  right: 54px;
}

.image-left .as-side-image {
  left: 50px;
}

.slidev-layout.image-right blockquote,
.slidev-layout.image-left blockquote {
  padding-inline: 18px;
}
</style>
