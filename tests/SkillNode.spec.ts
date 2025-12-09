import type { NodeProps } from '@vue-flow/core'
import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import SkillNode from '@/components/SkillNode.vue'

// TODO: Move all mock logic to mocks folder
//  Mutatable overrides for dynamic inline mocked data in each test
const vueFlowMocks: {
  updateNodeData: (...args: any[]) => any
  useNodesData: () => any
  useNodeConnections: () => any
  useVueFlow: () => any
} = {
  updateNodeData: () => { },
  useNodesData: () => ref([]),
  useNodeConnections: () => ref([]),
  useVueFlow: () => ({}),
}

// Mock module
vi.mock(import('@vue-flow/core'), async (importOriginal) => {
  const originalModule = await importOriginal()
  return {
    ...originalModule, // preserve all original exports
    useNodesData: () => vueFlowMocks.useNodesData(),
    useNodeConnections: () => vueFlowMocks.useNodeConnections(),
    useVueFlow: () => vueFlowMocks.useVueFlow(),
    updateNodeData: () => vueFlowMocks.updateNodeData(),
  }
})

describe('skillNode', () => {
  const nodeProps: NodeProps = {
    id: '1',
    dragging: true,
    resizing: true,
    dimensions: { width: 250, height: 100 },
    type: 'skill',
    position: { x: 500, y: 400 },
    connectable: true,
    data: {
      label: 'Skill 1',
      desc: 'Example skill',
      completed: true,
    },
    zIndex: 0,
    selected: false,
    events: {
      doubleClick: vi.fn(),
      mouseLeave: vi.fn(),
      mouseEnter: vi.fn(),
      mouseMove: vi.fn(),
      click: vi.fn(),
      contextMenu: vi.fn(),
      drag: vi.fn(),
      dragStart: vi.fn(),
      dragStop: vi.fn(),
    },
  }

  beforeEach(() => {
    // reset the per-test functions and data
    vueFlowMocks.updateNodeData = vi.fn()
    vueFlowMocks.useNodesData = () =>
      ref([
        { id: '1', data: { completed: true } },
        { id: '2', data: { completed: false } },
      ])
    vueFlowMocks.useNodeConnections = () => ref(['1'])
    vueFlowMocks.useVueFlow = () => ({
      updateNodeData: vueFlowMocks.updateNodeData,
      getNodes: () => [],
    })
  })

  it('renders with label & desc', () => {
    const wrapper = mount(SkillNode, {
      props: nodeProps,
      global: {
        stubs: {
          Handle: true,
        },
      },
    })

    const textNodes = wrapper.findAll('p')
    expect(textNodes[0]?.text()).toContain('Skill 1')
    expect(textNodes[1]?.text()).toContain('Example skill')
  })

  it('toggles uncompleted when source is uncompleted', async () => {
    const createdNodes: NodeProps[] = [
      nodeProps,
      { ...nodeProps, id: '2', data: { label: 'Skill 2', desc: 'Example skill', completed: true } },
    ]

    const nodeData = ref(
      createdNodes.map(node => ({
        id: node.id,
        type: node.type,
        data: node.data,
      })),
    )

    vueFlowMocks.useNodesData = () => nodeData

    const wrapper = mount(SkillNode, {
      props: createdNodes[1],
      global: {
        stubs: {
          Handle: true,
        },
      },
    })

    // Expect it to be completed first
    expect(wrapper.classes()).toContain('bg-green-700')

    // Change the mocked source node to uncompleted
    nodeData.value[0]!.data.completed = false
    await nextTick()

    // Expect update node data to have been called
    expect(vueFlowMocks.updateNodeData).toBeCalledWith('2', { completed: false })
  })
})
