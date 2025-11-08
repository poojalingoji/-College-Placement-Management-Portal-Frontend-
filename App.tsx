
import React, { useState } from 'react';
import { User, Role } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState<string>('Dashboard');

  const handleLogin = (role: Role) => {
    // Mock user data based on role
    const user: User = {
      name: `${role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()} User`,
      role: role,
      email: `${role.toLowerCase()}@example.com`,
    };
    setCurrentUser(user);
    setActivePage('Dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Sidebar user={currentUser} activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} onLogout={handleLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 md:p-8">
          <Dashboard user={currentUser} activePage={activePage} />
        </main>
      </div>
    </div>
  );
};

export default App;
