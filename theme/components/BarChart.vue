<script setup lang="ts">
import { computed } from 'vue'

type Value = number | string | null

const props = defineProps<{
  series: string[]
  groups: Record<string, Value[]>
  unit?: string
}>()

const toHeight = (value: Value) => Number(value) || 0

const highest = computed(() => Math.max(...Object.values(props.groups).flat().map(toHeight), 1))

const barStyle = (value: Value) => ({ height: `${toHeight(value) / highest.value * 100}%` })
</script>

<template>
  <div class="as-bar-chart">
    <div class="as-bar-legend">
      <span v-for="(name, index) in series" :key="name" :class="`as-series-${index + 1}`">{{ name }}</span>
    </div>
    <div class="as-bar-groups">
      <div v-for="(values, group) in groups" :key="group" class="as-bar-group">
        <div class="as-bars">
          <div v-for="(value, index) in values" :key="index" class="as-bar-slot">
            <template v-if="value !== null">
              <span>{{ value }}{{ unit }}</span>
              <div class="as-bar" :class="`as-series-${index + 1}`" :style="barStyle(value)" />
            </template>
          </div>
        </div>
        <div class="as-bar-name">
          {{ group }}
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.as-bar-chart {
  display: flex;
  flex-direction: column;
  font-size: 18px;
  line-height: 24px;
}

.as-bar-chart .as-series-1 {
  --as-series: var(--as-accent);
}

.as-bar-chart .as-series-2 {
  --as-series: var(--as-code);
}

.as-bar-chart .as-series-3 {
  --as-series: #9db9f0;
}

.as-bar-legend {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.as-bar-legend span::before {
  content: '';
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 5px;
  background: var(--as-series);
}

.as-bar-groups {
  display: flex;
  flex: 1;
  gap: 36px;
  min-height: 0;
  padding: 0 24px;
}

.as-bar-group {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  text-align: center;
}

.as-bars {
  display: flex;
  flex: 1;
  min-height: 0;
  padding-top: 40px;
}

.as-bar-slot {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: flex-end;
  white-space: nowrap;
}

.as-bar-slot span {
  height: 0;
  transform: translateY(-28px);
}

.as-bar {
  min-height: 1px;
  background: var(--as-series);
}

.as-bar-name {
  margin-top: 8px;
}
</style>
