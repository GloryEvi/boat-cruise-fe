import type { ReactNode } from 'react';
import { Navbar } from '../components/Navbar/Navbar';
import './MainLayout.css';
import { Footer } from '../components/footer/Footer';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};
