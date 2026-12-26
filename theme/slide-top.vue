<template>
  <span v-if="$slidev.themeConfigs.pageNumbers" class="as-page-number">{{ $page }}</span>
</template>

<style>
.as-page-number {
  position: absolute;
  right: 30px;
  bottom: 20px;
  color: #44546a;
  font-size: 16px;
  font-weight: 500;
}

.slidev-page:has(.slidev-layout.cover) .as-page-number {
  display: none;
}
</style>
