<script setup lang="ts">
const boxes = [
  { x: 50, y: 168, width: 129, height: 189, title: 'GitHub', lines: ['app repos and', 'k3s GitOps repo'], kind: 'source' },
  { x: 299, y: 168, width: 226, height: 84, title: 'Ephemeral runners', lines: ['self-hosted, one per job'], kind: 'inner' },
  { x: 651, y: 168, width: 234, height: 84, title: 'Zot registry', lines: ['signed images, Helm charts'], kind: 'inner' },
  { x: 299, y: 273, width: 226, height: 84, title: 'Argo CD', lines: ['app-of-apps, ApplicationSet'], kind: 'accent' },
  { x: 651, y: 273, width: 234, height: 84, title: 'Apps', lines: ['Backstage portal, services'], kind: 'inner' },
  { x: 50, y: 407, width: 129, height: 65, title: 'Tailscale', lines: ['subnet router'], kind: 'outside' },
  { x: 299, y: 407, width: 139, height: 65, title: 'Traefik', lines: ['ingress, MetalLB'], kind: 'service' },
  { x: 448, y: 407, width: 139, height: 65, title: 'cert-manager', lines: ['internal CA'], kind: 'service' },
  { x: 597, y: 407, width: 139, height: 65, title: 'OpenBao', lines: ['External Secrets'], kind: 'service' },
  { x: 746, y: 407, width: 139, height: 65, title: 'Monitoring', lines: ['Prometheus stack'], kind: 'service' },
]

const arrows = [
  { from: [187, 193], to: [291, 193], label: ['job'], labelAt: [228, 178] },
  { from: [291, 232], to: [187, 232], label: ['new tag'], labelAt: [228, 256] },
  { from: [187, 315], to: [291, 315], label: ['sync'], labelAt: [228, 300] },
  { from: [535, 210], to: [641, 210], label: ['push, sign'], labelAt: [588, 194] },
  { from: [535, 315], to: [641, 315], label: ['deploy'], labelAt: [588, 299] },
  { from: [768, 254], to: [768, 271], label: ['pull'], labelAt: [808, 267] },
  { from: [187, 440], to: [270, 440], label: ['remote', 'access'], labelAt: [228, 399] },
]

const compactKinds = ['outside', 'service']
const lineHeight = 18

const titleSize = (kind: string) => compactKinds.includes(kind) ? 17 : 21

const titleY = ({ y, height, lines, kind }: typeof boxes[number]) =>
  y + height / 2 - (lines.length * lineHeight + 4) / 2 + titleSize(kind) * 0.36

const arrowPath = ({ from: [x1, y1], to: [x2, y2] }: typeof arrows[number]) => {
  const length = Math.hypot(x2 - x1, y2 - y1)
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI
  return {
    d: `M0 -4.5 H${length - 9} V-9 L${length} 0 L${length - 9} 9 V4.5 H0 Z`,
    transform: `translate(${x1} ${y1}) rotate(${angle})`,
  }
}
</script>

<template>
  <svg class="cluster-map" viewBox="50 119 856 375" role="img" aria-label="Cluster architecture">
    <rect class="cluster" x="278" y="119" width="628" height="375" rx="20" />
    <text x="592" y="144">K3s cluster: two Dell OptiPlex, hosts set up with Ansible</text>
    <text x="592" y="395">Platform services</text>
    <g v-for="box in boxes" :key="box.title" :class="box.kind">
      <rect :x="box.x" :y="box.y" :width="box.width" :height="box.height" rx="12" />
      <text class="title" :x="box.x + box.width / 2" :y="titleY(box)" :style="{ fontSize: `${titleSize(box.kind)}px` }">{{ box.title }}</text>
      <text
        v-for="(line, index) in box.lines"
        :key="line"
        :x="box.x + box.width / 2"
        :y="titleY(box) + 24 + index * lineHeight"
        :style="{ fontSize: compactKinds.includes(box.kind) ? '14px' : '15px' }"
      >{{ line }}</text>
    </g>
    <g v-for="arrow in arrows" :key="arrow.label.join()">
      <path class="arrow" v-bind="arrowPath(arrow)" />
      <text
        v-for="(line, index) in arrow.label"
        :key="line"
        :x="arrow.labelAt[0]"
        :y="arrow.labelAt[1] + index * lineHeight"
        class="arrow-label"
      >{{ line }}</text>
    </g>
  </svg>
</template>

<style scoped>
.cluster-map {
  flex: 1 1 0;
  min-height: 0;
  margin: -8px 0 0 -8px;
}

text {
  fill: var(--as-text);
  font-size: 16px;
  text-anchor: middle;
}

.arrow-label {
  font-size: 15px;
}

.title {
  fill: #1f2937;
  font-weight: 800;
}

.cluster,
.outside rect {
  fill: var(--as-surface);
}

.inner rect,
.service rect {
  fill: #fff;
}

.source rect {
  fill: #1f2937;
}

.accent rect,
.arrow {
  fill: var(--as-accent);
}

.source text,
.accent text {
  fill: #fff;
}

.service .title,
.outside .title {
  fill: var(--as-accent);
}
</style>
