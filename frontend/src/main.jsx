import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { AppProvider } from './context/AppContext';
import "./styles/global.css";

createRoot(document.getElementById('root')).render(
  <AppProvider>
    <App />
  </AppProvider>
);