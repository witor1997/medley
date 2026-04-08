import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Certifique-se de que este é o App.jsx correto

// Cria a raiz do React apontando para a div com id 'root' do seu index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
