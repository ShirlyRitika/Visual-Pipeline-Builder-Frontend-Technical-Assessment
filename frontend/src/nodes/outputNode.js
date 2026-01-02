import { useState } from 'react';
import NodeBase from './NodeBase';

export default function OutputNode({ id, data }) {
  const [name, setName] = useState(data?.outputName || id);
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <NodeBase title="Output" inputs={[{ id: `${id}-value`, top: '50%' }]}>
      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} />

      <label>Type</label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option>Text</option>
        <option>Image</option>
      </select>
    </NodeBase>
  );
}
