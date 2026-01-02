import { useReactFlow } from 'reactflow';

export default function Toolbar() {
  const { addNodes } = useReactFlow();

  const createNode = (type) => {
    const id = `${type}-${Date.now()}`;

    addNodes({
      id,
      type,
      position: { x: 100, y: 100 },
      data: {}
    });
  };

  return (
    <div style={{ padding: 10, background: '#111827', color: 'white' }}>
      <button onClick={() => createNode('input')}>Input</button>{' '}
      <button onClick={() => createNode('text')}>Text</button>{' '}
      <button onClick={() => createNode('llm')}>LLM</button>{' '}
      <button onClick={() => createNode('output')}>Output</button>
    </div>
  );
}
