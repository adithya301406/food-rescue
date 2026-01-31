
import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, Donation, DonationStatus, ImpactStats } from './types';
import DonorDashboard from './components/DonorDashboard';
import ReceiverDashboard from './components/ReceiverDashboard';
import DriverDashboard from './components/DriverDashboard';
import AdminDashboard from './components/AdminDashboard';
import RoleSwitcher from './components/RoleSwitcher';
import LoginPage from './components/LoginPage';

const MOCK_USERS: User[] = [
  { id: 'u1', name: 'John (Restaurant)', role: UserRole.DONOR, location: { lat: 40.7128, lng: -74.006, address: 'The Italian Bistro, Broadway NY' }, organization: 'The Italian Bistro' },
  { id: 'u2', name: 'St. Mary’s Orphanage', role: UserRole.RECEIVER, location: { lat: 40.7306, lng: -73.9352, address: '5th Ave, Queens NY' }, organization: 'St. Mary’s' },
  { id: 'u3', name: 'Mike (Delivery)', role: UserRole.DRIVER, location: { lat: 40.7589, lng: -73.9851, address: 'Mobile - Times Square' } },
  { id: 'u4', name: 'Alice (Admin)', role: UserRole.ADMIN, location: { lat: 40.7128, lng: -74.006, address: 'Headquarters' } },
];

const INITIAL_DONATIONS: Donation[] = [
  {
    id: 'd1',
    donorId: 'u1',
    foodType: 'Pasta & Garlic Bread',
    quantity: '15 Servings',
    postedAt: new Date(Date.now() - 1000 * 60 * 30),
    expiryTime: new Date(Date.now() + 1000 * 60 * 60 * 4),
    status: DonationStatus.PENDING,
    pickupLocation: { lat: 40.7128, lng: -74.006, address: 'The Italian Bistro, Broadway NY' },
    safetyConfirmed: true,
  }
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]);
  const [donations, setDonations] = useState<Donation[]>(INITIAL_DONATIONS);
  const [stats, setStats] = useState<ImpactStats>({
    mealsServed: 12450,
    foodSavedKg: 3200,
    activeDonors: 45,
    activeReceivers: 28
  });

  const handleLogin = (name: string, phone: string) => {
    // For demo: Check if user exists or create a transient session
    const existing = MOCK_USERS.find(u => u.name.includes(name));
    if (existing) {
      setCurrentUser({ ...existing, phoneNumber: phone });
    } else {
      // Create a dummy user session if new
      setCurrentUser({
        id: 'new-user',
        name,
        role: UserRole.DONOR,
        phoneNumber: phone,
        location: { lat: 40.7128, lng: -74.006, address: 'Default Location' }
      });
    }
    setIsAuthenticated(true);
  };

  const handlePostDonation = (newDonation: Omit<Donation, 'id' | 'postedAt' | 'status'>) => {
    const donation: Donation = {
      ...newDonation,
      id: Math.random().toString(36).substr(2, 9),
      postedAt: new Date(),
      status: DonationStatus.PENDING,
    };
    setDonations([donation, ...donations]);
  };

  const updateDonationStatus = (id: string, updates: Partial<Donation>) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  const renderDashboard = () => {
    switch (currentUser.role) {
      case UserRole.DONOR:
        return <DonorDashboard user={currentUser} donations={donations.filter(d => d.donorId === currentUser.id)} onPost={handlePostDonation} />;
      case UserRole.RECEIVER:
        return <ReceiverDashboard user={currentUser} availableDonations={donations.filter(d => d.status === DonationStatus.PENDING)} myDonations={donations.filter(d => d.receiverId === currentUser.id)} onClaim={(id) => updateDonationStatus(id, { receiverId: currentUser.id, status: DonationStatus.CLAIMED, deliveryLocation: currentUser.location })} />;
      case UserRole.DRIVER:
        return <DriverDashboard user={currentUser} activeDeliveries={donations.filter(d => (d.status === DonationStatus.CLAIMED || d.status === DonationStatus.PICKED_UP) && (!d.driverId || d.driverId === currentUser.id))} onUpdateStatus={updateDonationStatus} />;
      case UserRole.ADMIN:
        return <AdminDashboard stats={stats} donations={donations} users={MOCK_USERS} />;
      default:
        return <div>Unauthorized</div>;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-lg">
              <i className="fa-solid fa-hand-holding-heart text-xl"></i>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              FoodShare
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <RoleSwitcher 
              currentRole={currentUser.role} 
              onSwitch={(role) => {
                const newUser = MOCK_USERS.find(u => u.role === role);
                if (newUser) setCurrentUser({ ...newUser, phoneNumber: currentUser.phoneNumber });
              }} 
            />
            <div className="hidden sm:flex items-center gap-3 ml-4 pl-4 border-l border-slate-200 text-sm font-medium">
              <span className="text-slate-500">Welcome,</span>
              <span className="text-slate-900">{currentUser.name}</span>
              <button 
                onClick={() => setIsAuthenticated(false)}
                className="ml-2 text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {renderDashboard()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">© 2024 FoodShare Logistics. Reducing waste, sharing hope.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
