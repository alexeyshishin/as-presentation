<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="as-brace">
    <div>
      <slot />
    </div>
    <div class="as-brace-mark">
      <svg viewBox="0 0 40 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 3 H12 Q22 3 22 14 V89 Q22 100 32 100 H38 H32 Q22 100 22 111 V186 Q22 197 12 197 H2" />
      </svg>
    </div>
    <span class="as-brace-label">{{ label }}</span>
  </div>
</template>

<style>
.as-brace {
  display: flex;
  align-items: center;
  gap: 24px;
}

.as-brace-mark {
  position: relative;
  flex: none;
  align-self: stretch;
  width: 40px;
}

.as-brace-mark svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.as-brace-mark path {
  fill: none;
  stroke: var(--as-text);
  stroke-width: 6px;
  vector-effect: non-scaling-stroke;
}

.as-brace-label {
  color: var(--as-accent);
  font-size: 28px;
  font-weight: 700;
  white-space: nowrap;
}
</style>
