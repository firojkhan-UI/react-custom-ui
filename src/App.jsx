import { Button } from './components/Button';

function App() {
  return (
    <main style={{ padding: 32 }}>
      <h1>React Custom UI</h1>
      <Button onClick={() => alert('Button clicked!')}>Primary button</Button>
      <Button variant="secondary">Secondary button</Button>
    </main>
  );
}

export default App;