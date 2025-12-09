<script lang="ts" setup>
import * as v from 'valibot'
import { reactive, watch } from 'vue'

const props = defineProps<{ open?: boolean }>()

const emit = defineEmits(['close', 'addNode'])

const schema = v.object({
  label: v.pipe(
    v.string(),
    v.minLength(2, 'Must be at least 2 characters'),
    v.maxLength(12, 'Must not exceed 12 characters'),
  ),
  desc: v.pipe(
    v.string(),
    v.minLength(5, 'Must be at least 5 characters'),
    v.maxLength(75, 'Must not exceed 75 characters'),
  ),
})

const state = reactive({
  label: '',
  desc: '',
})

function handleSubmit() {
  emit('addNode', state)
  emit('close')
}

watch(() => props.open, () => {
  if (!props.open) {
    state.label = ''
    state.desc = ''
  }
})
</script>

<template>
  <USlideover
    :open="open"
    title="Add a skill"
    :close="{ onClick: () => emit('close', false) }"
  >
    <template #body>
      <UForm
        :schema="schema"
        :state="state"
        class="space-y-4"
        @submit="handleSubmit"
      >
        <UFormField
          label="Label"
          name="label"
        >
          <UInput v-model="state.label" />
        </UFormField>
        <UFormField
          label="Description"
          name="desc"
        >
          <UInput v-model="state.desc" />
        </UFormField>
        <UButton
          color="primary"
          type="submit"
        >
          Submit
        </UButton>
      </UForm>
    </template>
  </USlideover>
</template>
