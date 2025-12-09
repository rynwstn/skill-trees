import type { useVueFlow } from '@vue-flow/core'
import type { Ref } from 'vue'
import { computed } from 'vue'

type GetNodesReturnType = ReturnType<typeof useVueFlow>['nodes']

// TODO: Add word index and cache index for better performance and less recomputing
export const useSearch = (search?: Ref<string>, nodes?: GetNodesReturnType) => {
  const filteredNodes = computed(() => {
    if (!search?.value || !nodes?.value) {
      return []
    }

    const matchedNodes = nodes.value.filter((node) => {
      const label = node.data.label.toLowerCase()
      const desc = node.data.desc.toLowerCase()
      const searchTerm = search.value.toLowerCase()

      return label.includes(searchTerm) || desc.includes(searchTerm)
    })

    const nodeIds = matchedNodes.map(node => node.id)
    return nodeIds
  })

  return { filteredNodes }
}
