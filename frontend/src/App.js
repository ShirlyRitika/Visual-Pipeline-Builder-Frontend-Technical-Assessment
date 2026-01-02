import { ReactFlowProvider } from 'reactflow';
import PipelineUI from './PipelineUI';
import Toolbar from './Toolbar';
import SubmitButton from './submit';
import 'reactflow/dist/style.css';

export default function App() {
  return (
    <ReactFlowProvider>
      <Toolbar />
      <PipelineUI />
      <SubmitButton />
    </ReactFlowProvider>
  );
}
