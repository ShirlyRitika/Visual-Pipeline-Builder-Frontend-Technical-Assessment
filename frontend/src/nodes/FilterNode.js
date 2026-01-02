import NodeBase from './NodeBase';

export const FilterNode = ({ id }) => (
  <NodeBase
    title="Filter"
    inputs={[{ id: `${id}-input`, top: '50%' }]}
    outputs={[{ id: `${id}-output`, top: '50%' }]}
  >
    <div>Filters incoming data</div>
  </NodeBase>
);
