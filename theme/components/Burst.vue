<script setup lang="ts">
import { useId } from 'vue'

const rayAngles = [0, 45, 90, 135, 180, 225, 270, 315]
const gradientId = `as-burst-${useId()}`
</script>

<template>
  <svg class="as-burst" viewBox="-100 -100 200 200" aria-hidden="true">
    <defs>
      <radialGradient :id="gradientId" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">
        <stop class="as-burst-core" offset="0.25" />
        <stop class="as-burst-edge" offset="1" />
      </radialGradient>
    </defs>
    <path
      v-for="angle in rayAngles"
      :key="angle"
      :fill="`url(#${gradientId})`"
      :transform="`rotate(${angle + 8})`"
      d="M0 -26 L26 -97 A100 100 0 0 0 -26 -97 Z"
    />
  </svg>
</template>

<style>
.as-burst {
  position: absolute;
  pointer-events: none;
}

.as-burst stop {
  stop-color: var(--slidev-theme-burst, var(--as-burst));
}

.as-burst .as-burst-edge {
  stop-opacity: 0;
}
</style>
