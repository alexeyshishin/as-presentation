<template>
  <div class="slidev-layout statement">
    <slot />
  </div>
</template>

<style>
.slidev-layout.statement {
  display: flex;
  flex-direction: column;
}

.slidev-layout.statement > * {
  flex-shrink: 0;
}

.slidev-layout.statement:has(> h1) {
  padding-bottom: 115px;
}

.slidev-layout.statement > h1 + *,
.slidev-layout.statement > :first-child:not(h1) {
  margin-top: auto;
}

.slidev-layout.statement > :last-child:not(h1) {
  margin-bottom: auto;
}
</style>
