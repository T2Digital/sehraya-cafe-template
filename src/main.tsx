import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';
import { initTenantBootstrap } from './tenantBootstrap';

initTenantBootstrap().finally(() => {
  registerSW({
    onNeedRefresh() {},
    onOfflineReady() {
      console.log('App is ready for offline work');
    },
  });

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
