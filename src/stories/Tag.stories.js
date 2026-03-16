import Tag from '../lib/Tag.vue'
import { ref } from 'vue'
export default {
  title: 'Components/Tag',
  component: Tag,
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'danger'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    closable: {
      control: 'boolean',
    },
  },
}

const Template = (args) => ({
  components: { Tag },
  setup() {
    return { args, visible: ref(true) }
  },
  template: `
    <div>
      <Tag
        v-if="visible"
        v-bind="args"
        @close="visible = false"
      >
        标签
      </Tag>
      <button style="margin-left: 12px;" @click="visible = true">
        重置
      </button>
    </div>
  `,
})
// 记得在 script 顶部引入 ref
// import { ref } from 'vue'

export const Playground = Template.bind({})
Playground.args = {
  type: 'primary',
  size: 'medium',
  closable: true,
}