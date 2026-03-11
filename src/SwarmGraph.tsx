import { ReactFlow, Background, Controls, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  { id: 'root', position: { x: 400, y: 50 }, data: { label: 'Root Goal' }, type: 'input' },
  { id: 'leaf_1', position: { x: 200, y: 150 }, data: { label: 'Subtask 1' } },
  { id: 'leaf_2', position: { x: 600, y: 150 }, data: { label: 'Subtask 2' } },
];

const initialEdges: Edge[] = [
  { id: 'e1', source: 'root', target: 'leaf_1' },
  { id: 'e2', source: 'root', target: 'leaf_2' },
];

export default function SwarmGraph() {
  return (
    <div style={{ width: '100%', height: '400px', border: '1px solid #eee', borderRadius: '8px' }}>
      <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
