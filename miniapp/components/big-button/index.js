Component({
  properties: { text: { type: String, value: '按钮' } },
  methods: { onTap() { this.triggerEvent('tap') } }
})

