import NodeBase from './NodeBase';

export const LoggerNode = ({ id }) => (
  <NodeBase
    title="Logger"
    inputs={[{ id: `${id}-input`, top: '50%' }]}
  >
    <div>Logs pipeline data</div>
  </NodeBase>
);
