/**
 * Professional Layout Component
 * Main layout wrapper with dark mode support
 */

import { ReactNode } from "react";
import Header from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main className="relative">{children}</main>
    </div>
  );
}
