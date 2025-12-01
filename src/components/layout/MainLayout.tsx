import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import './MainLayout.css';

export const MainLayout = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};
