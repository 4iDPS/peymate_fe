import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';

// Import the generated route tree
import { init, mountBackButton, mountSettingsButton } from '@telegram-apps/sdk-react';
import App from '@/App';

// initialize telegram mini app sdk
init();

mountBackButton();
mountSettingsButton();

// Render the app
const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
