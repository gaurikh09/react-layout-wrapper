import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Demo from './LayoutWrapper.jsx';
import './styles.css';

function App() {
  return (
    <main className="shell">
      <header className="page-header">
        <h1>Reusable React layout wrapper</h1>
        <p>Two panels share a layout and render different content through the children prop.</p>
      </header>
      <Demo />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
