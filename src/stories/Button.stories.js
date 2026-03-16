import BaseButton from '../lib/BaseButton.vue'

export default {
  title: 'Components/BaseButton',
  component: BaseButton,
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'success', 'danger'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
}

const Template = (args) => ({
  components: { BaseButton },
  setup() {
    return { args }
  },
  template: `<BaseButton v-bind="args">按钮</BaseButton>`,
})

export const Primary = Template.bind({})
Primary.args = {
  type: 'primary',
  size: 'medium',
}

export const Playground = Template.bind({})
Playground.args = {
  type: 'success',
  size: 'medium',
}