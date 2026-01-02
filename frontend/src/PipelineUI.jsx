import { useCallback } from 'react';
import ReactFlow, { addEdge, Background, Controls } from 'reactflow';
import { useNodesState, useEdgesState } from 'reactflow';

import InputNode from './nodes/inputNode';
import OutputNode from './nodes/outputNode';
import LLMNode from './nodes/llmNode';
import TextNode from './nodes/textNode';


const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
};

export default function PipelineUI() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  return (
    <div style={{ height: '80vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
