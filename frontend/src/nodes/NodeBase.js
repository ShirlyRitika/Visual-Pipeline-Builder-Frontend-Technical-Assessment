import { Handle, Position } from 'reactflow';

export default function NodeBase({ title, inputs = [], outputs = [], children }) {
  return (
    <div className="node-box">
      {inputs.map((h, i) => (
        <Handle
          key={i}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ top: h.top }}
        />
      ))}

      <div className="node-header">{title}</div>

      <div className="node-content">
        {children}
      </div>

      {outputs.map((h, i) => (
        <Handle
          key={i}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ top: h.top }}
        />
      ))}
    </div>
  );
}
