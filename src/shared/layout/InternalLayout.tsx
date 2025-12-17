import type { ReactNode } from 'react';
import { InternalNavbar } from '../components/InternalNavbar/InternalNavbar';
import { Footer } from '../components/footer/Footer';
import './InternalLayout.css';

interface InternalLayoutProps {
  children: ReactNode;
}

export const InternalLayout = ({ children }: InternalLayoutProps) => {
  return (
    <div className="internal-layout">
      <InternalNavbar />
      <main className="internal-main-content">{children}</main>
      <Footer />
    </div>
  );
};
