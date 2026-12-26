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
  object-fit: contain;
}
</style>
