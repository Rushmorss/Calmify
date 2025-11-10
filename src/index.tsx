import React from 'react';
import './index.css';
import { render } from 'react-dom';
import { App } from './App';
import { AppProvider } from './contexts/AppContext';
render(<AppProvider>
    <App />
  </AppProvider>, document.getElementById('root'));