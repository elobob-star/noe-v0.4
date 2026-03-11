import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls, Node, Edge } from '@xyflow/react';
import useWebSocket from 'react-use-websocket';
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

  // Connect to the Shadow State Bridge
  const { lastJsonMessage } = useWebSocket('ws://localhost:8080', {
    shouldReconnect: (closeEvent) => true,
  });

  useEffect(() => {
    if (lastJsonMessage) {
      const msg = lastJsonMessage as any;
      console.log('Received Shadow State update:', msg);
      
      if (msg.type === 'SWARM_START') {
        setNodes((nds) => nds.map(n => n.id === 'root' ? { ...n, data: { label: 'Root Goal (Running)' } } : n));
        setEdges((eds) => eds.map(e => ({ ...e, animated: true })));
      } else if (msg.type === 'SWARM_COMPLETE') {
        setNodes((nds) => nds.map(n => ({ ...n, data: { label: n.data.label.replace('Running', 'Complete').replace('Pending', 'Complete') } })));
        setEdges((eds) => eds.map(e => ({ ...e, animated: false })));
      }
    }
  }, [lastJsonMessage]);

  return (
    <div style={{ width: '100%', height: '400px', border: '1px solid #eee', borderRadius: '8px' }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
