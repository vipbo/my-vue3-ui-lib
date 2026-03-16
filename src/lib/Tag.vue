<template>
  <span
    class="tag"
    :class="[`tag--${type}`, `tag--${size}`]"
  >
    <slot />
    <button
      v-if="closable"
      class="tag__close"
      type="button"
      @click.stop="$emit('close')"
    >
      ×
    </button>
  </span>
</template>

<script setup>
const props = defineProps({
  // 语义类型：primary / success / warning / danger
  type: {
    type: String,
    default: 'primary',
  },
  // 尺寸：small / medium / large
  size: {
    type: String,
    default: 'medium',
  },
  // 是否可关闭
  closable: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #fff;
}

.tag--primary {
  background-color: #409eff;
}

.tag--success {
  background-color: #67c23a;
}

.tag--warning {
  background-color: #e6a23c;
}

.tag--danger {
  background-color: #f56c6c;
}

.tag--small {
  font-size: 12px;
  padding: 1px 6px;
}

.tag--large {
  font-size: 14px;
  padding: 4px 10px;
}

.tag__close {
  margin-left: 4px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 12px;
  padding: 0;
  line-height: 1;
}
</style>