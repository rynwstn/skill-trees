import dagre from '@dagrejs/dagre'
import { Position, useVueFlow } from '@vue-flow/core'
import { ref } from 'vue'

// Creates a directed graph layout using dagre and updates node positions accordingly
// dagre version locked due to ^2.0.0 introduced ESM issues
export function useLayout() {
  const { findNode, getNodes, getEdges, updateNode } = useVueFlow()

  const graph = ref(new dagre.graphlib.Graph())

  function formatLayout() {
    const nodes = getNodes.value
    const edges = getEdges.value

    const dagreGraph = new dagre.graphlib.Graph()

    graph.value = dagreGraph

    dagreGraph.setDefaultEdgeLabel(() => ({}))

    // Set graph direction & distance between nodes & edges
    dagreGraph.setGraph({ rankdir: 'BT', nodesep: 200, edgesep: 200, ranksep: 200 })

    for (const node of nodes) {
      const graphNode = findNode(node.id)

      dagreGraph.setNode(node.id, {
        width: graphNode?.dimensions.width || 150,
        height: graphNode?.dimensions.height || 50,
      })
    }

    for (const edge of edges) {
      dagreGraph.setEdge(edge.source, edge.target)
    }

    dagre.layout(dagreGraph)

    // Update nodes with updated positions from dagre
    for (const node of nodes) {
      const nodeWithPosition = dagreGraph.node(node.id)

      updateNode(node.id, {
        ...node,
        targetPosition: Position.Bottom,
        sourcePosition: Position.Top,
        position: { x: nodeWithPosition.x, y: nodeWithPosition.y },
      })
    }
  }

  return { formatLayout }
}
