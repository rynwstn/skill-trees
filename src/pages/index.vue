<script setup lang="ts">
import type { FlowExportObject, Node } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { getOutgoers, useVueFlow, VueFlow } from '@vue-flow/core'
import { MiniMap } from '@vue-flow/minimap'
import { useLocalStorage, watchDebounced } from '@vueuse/core'
import { nextTick, ref } from 'vue'
import { useLayout } from '@/composables/useLayout'
import { seedEdges, seedNodes } from '@/data/seed'

// Empty object types will allow other nullish properties such as "" and 0.
// To remedy, a custom serializer was used as opposed to using default localStorage detection
// behaviour.
const flows = useLocalStorage<FlowExportObject>('example-nodes', null, {
  serializer: {
    read: v => v ? JSON.parse(v) : null,
    write: v => JSON.stringify(v),
  },
})

const { getNodes, getEdges, toObject, onInit, addNodes, addEdges, onConnect, fromObject, fitView } = useVueFlow()
const toast = useToast()
const { formatLayout } = useLayout()

const nodes = ref(seedNodes)
const edges = ref(seedEdges)
const addNodeOpen = ref(false)

// Parse state from local storage on initialization
onInit(() => {
  // If loading initial data, format layout
  if (!flows.value)
    formatLayout()

  // Load from storage
  fromObject(flows.value)

  nextTick(() =>
    fitView(),
  )
})

// Save to local storage on changes with debounce
watchDebounced([getNodes, getEdges], () => {
  flows.value = toObject()
}, { deep: true, debounce: 200, maxWait: 2000 })

function addNode(node: Node) {
  addNodes({
    id: crypto.randomUUID(),
    type: 'skill',
    position: { x: 500, y: 100 },
    data: {
      completed: false,
      ...node,
    },
  })

  toast.add({
    title: 'Skill added',
    icon: 'i-lucide-check-circle',
  })
}

// Traverse the target path to verify that the source node
// is not already a descendant of the target node.
const validConnection = (sourceId: string, targetId: string) => {
  // Store descendants that we've already traversed
  const visited = new Set<string>()

  // Returns TRUE if source is found in any descendant path of target,
  // will return FALSE only when all paths have been traversed.
  const checkDescendents = (currentId: string) => {
    if (currentId === sourceId)
      return true

    // If already visited, return false to discontinue the cycle,
    // this will fire on an interation and continue the path traversal loop.
    if (visited.has(currentId))
      return false

    visited.add(currentId)

    const descendants = getOutgoers({ id: currentId }, getNodes.value, getEdges.value)

    for (const descendant of descendants) {
      // If descendant check returns true, bubble return value up.
      if (checkDescendents(descendant.id)) {
        return true
      }
    }

    return false
  }

  return !checkDescendents(targetId)
}

// Validate each connection
onConnect((connection) => {
  const valid = validConnection(connection.source, connection.target)

  if (!valid) {
    return toast.add({
      title: 'Cannot create circular dependencies',
      icon: 'i-lucide-circle-alert',
    })
  }

  addEdges({
    id: `${connection.source}->${connection.target}`,
    source: connection.source,
    target: connection.target,
    type: 'skill',
  })
})
</script>

<template>
  <div style="width: 100vw; height: 100vh;">
    <div class="absolute top-5 left-1/2 -translate-x-1/2 z-10">
      <h1 class="text-4xl font-bold">
        Skill tree
      </h1>
    </div>
    <div class="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
      <div class="flex items-center gap-3">
        <Search />
        <UButton
          icon="i-lucide-shuffle"
          variant="subtle"
          @click="formatLayout()"
        >
          Format
        </UButton>
        <UButton
          icon="i-lucide-plus-circle"
          @click="addNodeOpen = true"
        >
          Add skill
        </UButton>
      </div>
    </div>
    <VueFlow
      :nodes="nodes"
      :edges="edges"
    >
      <Background
        pattern-color="#404040"
        :gap="20"
      />
      <MiniMap />
      <template #node-skill="skillNodeProps">
        <SkillNode v-bind="skillNodeProps" />
      </template>

      <template #edge-skill="skillEdgeProps">
        <SkillEdge v-bind="skillEdgeProps" />
      </template>
      <AddSkillNode
        :open="addNodeOpen"
        @close="addNodeOpen = false"
        @add-node="addNode"
      />
    </VueFlow>
  </div>
</template>

<style>
@import '@vue-flow/core/dist/style.css';
@import '@vue-flow/core/dist/theme-default.css';
</style>
