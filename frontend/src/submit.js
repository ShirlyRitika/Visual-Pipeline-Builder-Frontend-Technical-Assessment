import { useReactFlow } from 'reactflow';

export default function SubmitButton() {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async () => {
    const nodes = getNodes();
    const edges = getEdges();

    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const result = await response.json();

      alert(
        `Pipeline Summary\n\n` +
        `Nodes: ${result.num_nodes}\n` +
        `Edges: ${result.num_edges}\n` +
        `Is DAG: ${result.is_dag}`
      );
    } catch (error) {
      alert('Failed to submit pipeline');
      console.error(error);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: 10 }}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
