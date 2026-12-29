import {createRoot} from 'react-dom/client';
import './index.css';
import App from './App';
if (window.parent === window) {
  location.replace('/explore-3d'+location.search);
} else {
  createRoot(document.getElementById('root')!).render(<App/>);
}
