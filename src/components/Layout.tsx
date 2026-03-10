import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  action?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, title, action }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-lg relative flex flex-col">
        {/* Header */}
        <header className="bg-orange-500 text-white p-4 sticky top-0 z-10 shadow-md">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">{title || '生日管家'}</h1>
            {action && <div>{action}</div>}
          </div>
        </header>

        {/* Content */}
        {/* Added extra bottom padding (pb-24) to prevent content from being hidden by mobile browser bottom bars */}
        <main className="flex-1 p-4 pb-24 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
