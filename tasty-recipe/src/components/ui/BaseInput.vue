<template>
  <div class="mb-3">
    <label :for="identity" class="fw-semibold">
      {{ label }}<span style="color: #cb3a31">*</span>
      <slot></slot>
    </label>
    <input :class="[{ 'd-none': isImage }, 'form-control']" />
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  type: {
    type: String,
    default: "text",
  },
  identity: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: "",
  },
  readonly: {
    type: [String, Boolean],
    default: false,
  },
  label: {
    type: String,
    default: "",
  },
  isImage: {
    type: Boolean,
    require: true,
    default: false,
  },
});

defineEmits(["update:modelValue"]);
</script>
