<script setup lang="ts">
import type { NodeProps } from '@vue-flow/core'
import { Handle, Position, useNodeConnections, useNodesData, useVueFlow } from '@vue-flow/core'
import { computed, watch } from 'vue'

const props = defineProps<NodeProps>()
const { updateNodeData } = useVueFlow()

const completed = computed({
  get: () => props.data.completed,
  set: (v: boolean) => {
    updateNodeData(props.id, { completed: v })
  },
})

// Get all connections where this node is the target
const nodeDependecies = useNodeConnections({
  handleType: 'target',
})

// Get data of all source nodes from the connections
const nodeDependeciesData = useNodesData(() =>
  nodeDependecies.value.map(connection => connection.source),
)

const hasUncompletedDeps = computed(() => {
  return !!nodeDependeciesData.value.filter(node => !node.data.completed).length
})

// If any dependency is uncompleted, set this node to uncompleted
watch(hasUncompletedDeps, () => {
  if (hasUncompletedDeps.value) {
    completed.value = false
  }
})
</script>

<template>
  <button
    type="button"
    class="px-6 py-4 rounded-md w-65 text-left"
    :class="{
      'bg-green-700 text-white': completed,
      'bg-zinc-200 text-zinc-900': !completed,
      'opacity-50 text-zinc-900': hasUncompletedDeps,
    }"
    @click="!hasUncompletedDeps ? completed = !completed : undefined"
  >
    <Handle
      type="source"
      :position="Position.Top"
    />
    <div class="flex items-center gap-2 flex-wrap">
      <div class="flex flex-col w-full gap-1">
        <div class="flex justify-between w-full items-center gap-2">
          <p class="font-semibold text-lg leading-5">
            {{ data.label }}
          </p>
          <UIcon
            v-if="completed"
            name="i-lucide-lock-open"
            class="size-4"
          />
          <UIcon
            v-else
            name="i-lucide-lock"
            class="size-4"
          />
        </div>
        <p class="text-sm">
          {{ data.desc }}
        </p>
      </div>
    </div>
    <Handle
      type="target"
      :position="Position.Bottom"
    />
  </button>
</template>
