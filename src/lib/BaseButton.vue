<template>
  <button
    class="base-button"
    :class="[`base-button--${type}`, `base-button--${size}`]"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'primary', // primary / success / danger
  },
  size: {
    type: String,
    default: 'medium', // small / medium / large
  },
})
</script>

<style scoped>
.base-button {
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
  color: #fff;
}

.base-button--primary {
  background-color: #409EFF;
}

.base-button--success {
  background-color: #67C23A;
}

.base-button--danger {
  background-color: #F56C6C;
}

.base-button--small {
  font-size: 12px;
  padding: 4px 10px;
}

.base-button--large {
  font-size: 14px;
  padding: 8px 18px;
}
</style>