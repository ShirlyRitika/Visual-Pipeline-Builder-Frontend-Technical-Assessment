import NodeBase from './NodeBase';

export const MathNode = ({ id }) => (
  <NodeBase
    title="Math"
    inputs={[
      { id: `${id}-a`, top: '35%' },
      { id: `${id}-b`, top: '65%' }
    ]}
    outputs={[{ id: `${id}-result`, top: '50%' }]}
  >
    <div>Performs calculations</div>
  </NodeBase>
);
