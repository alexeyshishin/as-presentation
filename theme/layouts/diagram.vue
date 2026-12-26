<template>
  <div class="slidev-layout diagram">
    <slot />
  </div>
</template>

<style>
.slidev-layout.diagram {
  display: flex;
  flex-direction: column;
}

.slidev-layout.diagram > * {
  flex-shrink: 0;
}

.slidev-layout.diagram > p:has(> img),
.slidev-layout.diagram > img,
.slidev-layout.diagram > .as-bar-chart,
.slidev-layout.diagram > .mermaid {
  flex: 1 1 0;
  min-height: 0;
  margin: 0;
}

.slidev-layout.diagram > p:has(> img) {
  display: flex;
  align-items: center;
  justify-content: center;
}

.slidev-layout.diagram img {
  max-width: 100%;
  max-height: 100%;
  border-radius: 12px;
  object-fit: contain;
}

.slidev-layout.diagram > :is(p:has(> img), .mermaid, .as-bar-chart) ~ p {
  margin-top: 12px;
  font-size: 18px;
  line-height: 24px;
}

.slidev-layout.diagram > h3 {
  margin-top: 12px;
}

.slidev-layout.diagram > :is(p:has(> img), .mermaid, .as-bar-chart) ~ h3 + p {
  margin-top: 0;
}

.slidev-layout.diagram > p:has(> img) ~ :is(h3, p) {
  text-align: center;
}
</style>
