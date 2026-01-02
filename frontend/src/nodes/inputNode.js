import { useState } from 'react';
import NodeBase from './NodeBase';

export default function InputNode({ id, data }) {
  const [name, setName] = useState(data?.inputName || id);
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <NodeBase title="Input" outputs={[{ id: `${id}-value`, top: '50%' }]}>
      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} />

      <label>Type</label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option>Text</option>
        <option>File</option>
      </select>
    </NodeBase>
  );
}
