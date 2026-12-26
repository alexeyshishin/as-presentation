<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

defineProps<{ photo?: string }>()
</script>

<template>
  <div class="slidev-layout cover" :class="{ 'has-photo': photo }">
    <Burst class="cover-burst-main" />
    <Burst class="cover-burst-corner" />
    <div class="cover-text">
      <slot />
    </div>
    <img v-if="photo" class="cover-portrait" :src="resolveAssetUrl(photo)" alt="">
  </div>
</template>

<style>
.cover-burst-main {
  top: -100px;
  right: -110px;
  width: 720px;
  opacity: 0.5;
}

.cover-burst-corner {
  top: -105px;
  left: -70px;
  width: 310px;
  opacity: 0.3;
}

.cover-text {
  position: absolute;
  top: 137px;
  right: 54px;
  left: 58px;
}

.cover.has-photo .cover-text {
  right: auto;
  width: 440px;
}

.slidev-layout.cover h1 {
  min-height: 132px;
  margin-bottom: 68px;
  font-size: 53px;
  line-height: 66px;
}

.slidev-layout.cover h2 {
  margin-bottom: 6px;
  font-size: 35px;
  line-height: 43px;
}

.slidev-layout.cover p {
  line-height: 29px;
}

.slidev-layout.cover strong {
  color: inherit;
}

.cover-portrait {
  position: absolute;
  top: 94px;
  left: 537px;
  width: 335px;
  height: 335px;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 20%;
}
</style>
