import type { Node } from '@vue-flow/core'

// TODO: Extend node type to allow type safety on data properties
export const seedNodes: Node[] = [
  {
    id: '1',
    type: 'skill',
    position: { x: 250, y: 5 },
    data: {
      label: 'Programming Basics',
      desc: 'Learn the fundamentals of programming, including variables and loops etc.',
      completed: false,
    },
  },
  {
    id: '2',
    type: 'skill',
    position: { x: 100, y: 100 },
    data: {
      label: 'Data Structures',
      desc: 'Understand arrays, linked lists, stacks, queues, and trees.',
      completed: false,
    },
  },
  {
    id: '3',
    type: 'skill',
    position: { x: 400, y: 100 },
    data: {
      label: 'Algorithms',
      desc: 'Learn sorting, searching, and dynamic programming algorithms.',
      completed: false,
    },
  },
  {
    id: '4',
    type: 'skill',
    position: { x: 250, y: 200 },
    data: {
      label: 'Version Control',
      desc: 'Master Git and GitHub for version control and collaboration.',
      completed: false,
    },
  },
  {
    id: '5',
    type: 'skill',
    position: { x: 100, y: 300 },
    data: {
      label: 'Frontend Development',
      desc: 'Learn HTML, CSS, and JavaScript to build user interfaces.',
      completed: false,
    },
  },
  {
    id: '6',
    type: 'skill',
    position: { x: 400, y: 300 },
    data: {
      label: 'Backend Development',
      desc: 'Understand server-side programming, databases, and APIs.',
      completed: false,
    },
  },
  {
    id: '7',
    type: 'skill',
    position: { x: 250, y: 400 },
    data: {
      label: 'Full-Stack Development',
      desc: 'Combine frontend and backend skills to build complete applications.',
      completed: false,
    },
  },
]

export const seedEdges = [
  {
    id: 'e1->2',
    source: '1',
    target: '2',
    type: 'skill',
  },
  {
    id: 'e1->3',
    source: '1',
    target: '3',
    type: 'skill',
  },
  {
    id: 'e2->4',
    source: '2',
    target: '4',
    type: 'skill',
  },
  {
    id: 'e3->4',
    source: '3',
    target: '4',
    type: 'skill',
  },
  {
    id: 'e4->5',
    source: '4',
    target: '5',
    type: 'skill',
  },
  {
    id: 'e4->6',
    source: '4',
    target: '6',
    type: 'skill',
  },
  {
    id: 'e5->7',
    source: '5',
    target: '7',
    type: 'skill',
  },
  {
    id: 'e6->7',
    source: '6',
    target: '7',
    type: 'skill',
  },
]
