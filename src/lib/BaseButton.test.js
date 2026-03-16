import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import BaseButton from './BaseButton.vue'

describe('BaseButton', () => {
  it('渲染插槽文本', () => {
    const wrapper = mount(BaseButton, {
      slots: { default: '按钮' },
    })
    expect(wrapper.text()).toBe('按钮')
  })

  it('根据 type 和 size 添加 class', () => {
    const wrapper = mount(BaseButton, {
      props: { type: 'success', size: 'large' },
    })
    expect(wrapper.classes()).toContain('base-button--success')
    expect(wrapper.classes()).toContain('base-button--large')
  })

  it('点击触发 click 事件', async () => {
    const wrapper = mount(BaseButton, { slots: { default: '点我' } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeDefined()
    expect(wrapper.emitted('click').length).toBeGreaterThanOrEqual(1)
  })
})