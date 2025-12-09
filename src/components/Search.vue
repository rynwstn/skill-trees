<script lang="ts" setup>
import { useVueFlow } from '@vue-flow/core'
import { debouncedRef } from '@vueuse/core'
import { ref, watch } from 'vue'
import { useSearch } from '@/composables/useSearch'

const { getNodes, updateNode } = useVueFlow()

const search = ref('')
const searchVal = debouncedRef(search)
const { filteredNodes } = useSearch(searchVal, getNodes)

// UNFINISHED - Needs reworking, the logic currently
// doesn't consider that the highlight class will persist in state
watch(filteredNodes, () => {
  // Converted to a set for faster lookup
  const matchSet = new Set(filteredNodes.value)
  getNodes.value.forEach((node) => {
    const shouldHighlight = matchSet.has(node.id)
    updateNode(node.id, {
      class: shouldHighlight ? 'highlighted' : '',
    })
  })
})
</script>

<template>
  <UInput
    v-model="search"
    class="max-w-50"
    icon="i-lucide-search"
    placeholder="Search skills..."
    clearable
  />
</template>
