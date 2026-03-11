import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  { id: 'root', position: { x: 400, y: 50 }, data: { label: 'Root Goal (Pending)' }, type: 'input' },
  { id: 'leaf_1', position: { x: 200, y: 150 }, data: { label: 'Subtask 1 (Pending)' } },
  { id: 'leaf_2', position: { x: 600, y: 150 }, data: { label: 'Subtask 2 (Pending)' } },
];

const initialEdges: Edge[] = [
  { id: 'e1', source: 'root', target: 'leaf_1', animated: false },
  { id: 'e2', source: 'root', target: 'leaf_2', animated: false },
];

export default function SwarmGraph() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  // Mock real-time state streaming
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setNodes((nds) => nds.map(n => n.id === 'root' ? { ...n, data: { label: 'Root Goal (Running)' } } : n));
      setEdges((eds) => eds.map(e => ({ ...e, animated: true })));
    }, 1000);

    const timer2 = setTimeout(() => {
      setNodes((nds) => nds.map(n => n.id.startsWith('leaf') ? { ...n, data: { label: n.data.label.replace('Pending', 'Running') } } : n));
    }, 2000);

    const timer3 = setTimeout(() => {
      setNodes((nds) => nds.map(n => ({ ...n, data: { label: n.data.label.replace('Running', 'Complete') } })));
      setEdges((eds) => eds.map(e => ({ ...e, animated: false })));
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '400px', border: '1px solid #eee', borderRadius: '8px' }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
