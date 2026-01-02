import NodeBase from './NodeBase';

export const DelayNode = ({ id }) => (
  <NodeBase
    title="Delay"
    inputs={[{ id: `${id}-in`, top: '50%' }]}
    outputs={[{ id: `${id}-out`, top: '50%' }]}
  >
    <div>Delays the input signal</div>
  </NodeBase>
);
