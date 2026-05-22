import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
}

export default function Layout({ children, title, showBack = true }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen max-w-2xl mx-auto px-4 py-6">
      {/* 顶栏 */}
      {!isHome && (
        <div className="flex items-center gap-4 mb-6">
          {showBack && (
            <Link
              to="/"
              className="p-2 rounded-lg hover:bg-red-primary/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-red-primary" />
            </Link>
          )}
          {title && (
            <h1 className="font-title text-xl text-red-primary">{title}</h1>
          )}
        </div>
      )}

      {/* 内容 */}
      <main className="animate-fade-in">{children}</main>

      {/* 底部 */}
      <footer className="mt-12 text-center text-sm text-red-primary/40 font-body">
        <div className="decoration-line" />
        <p>⚠️ 仅供娱乐参考 · 命运掌握在自己手中</p>
      </footer>
    </div>
  );
}
