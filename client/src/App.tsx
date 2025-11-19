import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { router } from './routes/router';
import './index.css';

const App = () => (
  <>
    <RouterProvider router={router} />
    <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
  </>
);

export default App;
