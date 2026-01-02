import NodeBase from './NodeBase';

export default function LLMNode({ id }) {
  return (
    <NodeBase
      title="LLM"
      inputs={[
        { id: `${id}-system`, top: '33%' },
        { id: `${id}-prompt`, top: '66%' }
      ]}
      outputs={[{ id: `${id}-response`, top: '50%' }]}
    >
      <div>This is a LLM node.</div>
    </NodeBase>
  );
}
