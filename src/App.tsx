import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './store/AuthStore';
import { router } from './router';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
