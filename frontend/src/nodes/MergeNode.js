import NodeBase from './NodeBase';

export const MergeNode = ({ id }) => (
  <NodeBase
    title="Merge"
    inputs={[
      { id: `${id}-left`, top: '35%' },
      { id: `${id}-right`, top: '65%' }
    ]}
    outputs={[{ id: `${id}-out`, top: '50%' }]}
  >
    <div>Merges two inputs</div>
  </NodeBase>
);
