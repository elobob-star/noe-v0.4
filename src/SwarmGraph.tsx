import { useState, useEffect, useCallback } from 'react';
import { ReactFlow, Background, Controls, Node, Edge, useNodesState, useEdgesState } from '@xyflow/react';
import useWebSocket from 'react-use-websocket';
import '@xyflow/react/dist/style.css';

export default function SwarmGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Connect to the Shadow State Bridge
  const { lastJsonMessage } = useWebSocket('ws://localhost:8080', {
    shouldReconnect: (closeEvent) => true,
  });

  useEffect(() => {
    if (lastJsonMessage) {
      const msg = lastJsonMessage as any;
      console.log('Shadow State Event:', msg);
      
      if (msg.type === 'GRAPH_CREATED') {
        const { graph } = msg;
        const newNodes: Node[] = Object.values(graph.nodes).map((n: any, i: number) => ({
          id: n.id,
          position: { x: 400 + (i * 50) - 100, y: 50 + (i * 100) },
          data: { label: `${n.name} (Pending)` },
          className: 'transition-all duration-500 border-gray-200'
        }));
        const newEdges: Edge[] = [];
        Object.values(graph.nodes).forEach((n: any) => {
          n.children.forEach((childId: string) => {
            newEdges.push({ id: `e-${n.id}-${childId}`, source: n.id, target: childId, animated: false });
          });
        });
        setNodes(newNodes);
        setEdges(newEdges);
      } else if (msg.type === 'NODE_STATUS_UPDATE') {
        setNodes((nds) => nds.map(n => {
          if (n.id === msg.nodeId) {
            let className = n.className;
            if (msg.status === 'running') className = 'border-black ring-2 ring-black/10 animate-pulse';
            if (msg.status === 'completed') className = 'border-green-500 bg-green-50';
            if (msg.status === 'failed') className = 'border-red-500 bg-red-50';
            
            return {
              ...n,
              className,
              data: { label: `${n.data.label.split(' (')[0]} (${msg.status})` }
            };
          }
          return n;
        }));

        if (msg.status === 'running') {
          setEdges((eds) => eds.map(e => e.source === msg.nodeId ? { ...e, animated: true } : e));
        } else if (msg.status === 'completed' || msg.status === 'failed') {
          setEdges((eds) => eds.map(e => e.source === msg.nodeId ? { ...e, animated: false } : e));
        }
      }
    }
  }, [lastJsonMessage, setNodes, setEdges]);

  return (
    <div style={{ width: '100%', height: '500px', background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: '12px' }}>
      <ReactFlow 
        nodes={nodes} 
        edges={edges} 
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background color="#f0f0f0" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
