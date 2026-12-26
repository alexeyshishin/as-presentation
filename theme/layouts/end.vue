<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

defineProps<{ photo?: string }>()
</script>

<template>
  <div class="slidev-layout end" :class="{ 'has-photo': photo }">
    <Burst class="end-burst-top-right" />
    <Burst class="end-burst-top-left" />
    <Burst class="end-burst-bottom" />
    <slot />
    <img v-if="photo" class="end-portrait" :src="resolveAssetUrl(photo)" alt="">
  </div>
</template>

<style>
.end-burst-top-right {
  top: -90px;
  right: -90px;
  width: 340px;
  opacity: 0.6;
}

.end-burst-top-left {
  top: -150px;
  left: -90px;
  width: 310px;
  opacity: 0.4;
}

.end-burst-bottom {
  bottom: -100px;
  left: 310px;
  width: 320px;
  opacity: 0.4;
}

.slidev-layout.end {
  padding-right: 40px;
}

.slidev-layout.end > :not(.as-burst, .end-portrait) {
  position: relative;
}

.slidev-layout.end h1 {
  margin-bottom: 57px;
  font-size: 53px;
  line-height: 64px;
}

.slidev-layout.end h2 {
  margin: 32px 0 6px;
  font-size: 35px;
  line-height: 43px;
}

.slidev-layout.end p {
  line-height: 29px;
}

.slidev-layout.end p + p {
  margin-top: 29px;
}

.slidev-layout.end strong {
  color: inherit;
}

.slidev-layout.end.has-photo {
  padding-left: 480px;
}

.slidev-layout.end.has-photo > h1 {
  margin-left: -422px;
}

.end-portrait {
  position: absolute;
  top: 112px;
  left: 58px;
  width: 357px;
  height: 357px;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 20%;
}
</style>
