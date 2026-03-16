import BaseButton from './BaseButton.vue'
import Tag from './Tag.vue'

export { BaseButton, Tag }

export default {
  install(app) {
    app.component('BaseButton', BaseButton)
    app.component('Tag', Tag)
  },
}