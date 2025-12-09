<script setup lang="ts">
import type { SmoothStepEdgeProps } from '@vue-flow/core'
import { SmoothStepEdge, useNodesData } from '@vue-flow/core'
import { computed } from 'vue'

interface SkillEdgeProps {
  sourceX: SmoothStepEdgeProps['sourceX']
  sourceY: SmoothStepEdgeProps['sourceY']
  targetX: SmoothStepEdgeProps['targetX']
  targetY: SmoothStepEdgeProps['targetY']
  source: string
  target: string
  sourcePosition: SmoothStepEdgeProps['sourcePosition']
  targetPosition: SmoothStepEdgeProps['targetPosition']
}

const props = defineProps<SkillEdgeProps>()

const nodesData = useNodesData(() => [props.target, props.source])

const targetNodeData = computed(() => nodesData.value[0]?.data)
const sourceNodeData = computed(() => nodesData.value[1]?.data)
</script>

<template>
  <SmoothStepEdge
    :source-x="sourceX"
    :source-y="sourceY"
    :target-x="targetX"
    :target-y="targetY"
    :source-position="sourcePosition"
    :target-position="targetPosition"
    :style="{
      stroke: sourceNodeData?.completed ? (targetNodeData?.completed ? '#22c55e' : 'white') : '#6b7280',
      strokeWidth: '3px',
    }"
  />
</template>
