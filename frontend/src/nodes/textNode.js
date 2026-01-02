import { useState, useEffect } from 'react';
import NodeBase from './NodeBase';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export default function TextNode({ id, data }) {
  const [text, setText] = useState(data?.text || '');
  const [vars, setVars] = useState([]);

  useEffect(() => {
    const matches = [...text.matchAll(VAR_REGEX)];
    const unique = [...new Set(matches.map(m => m[1]))];
    setVars(unique);
  }, [text]);

  const inputs = vars.map((v, i) => ({
    id: `${id}-${v}`,
    top: `${(i + 1) * (100 / (vars.length + 1))}%`
  }));

  return (
    <NodeBase title="Text" inputs={inputs} outputs={[{ id: `${id}-output`, top: '50%' }]}>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        style={{
          width: '100%',
          minHeight: 40,
          height: Math.max(40, text.split('\n').length * 20),
          resize: 'none'
        }}
      />
    </NodeBase>
  );
}
