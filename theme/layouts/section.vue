<template>
  <div class="slidev-layout section">
    <slot />
  </div>
</template>

<style>
.slidev-layout.section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 56px;
  text-align: center;
}

.slidev-layout.section > h1 {
  max-width: 80%;
  margin: 0;
  font-size: 53px;
}

.slidev-layout.section > h1:has(em) {
  font-size: 40px;
}

.slidev-layout.section > h1 + * {
  margin-top: 28px;
}
</style>
