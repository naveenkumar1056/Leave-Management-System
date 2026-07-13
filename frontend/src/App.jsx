import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className="app-bg" aria-hidden="true" />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
