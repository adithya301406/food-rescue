
import React from 'react';
import { User, Donation, DonationStatus } from '../types';

interface ReceiverDashboardProps {
  user: User;
  availableDonations: Donation[];
  myDonations: Donation[];
  onClaim: (id: string) => void;
}

const ReceiverDashboard: React.FC<ReceiverDashboardProps> = ({ user, availableDonations, myDonations, onClaim }) => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Receiver Portal</h2>
        <p className="text-slate-500">Find available food donations near {user.location.address}.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <i className="fa-solid fa-satellite-dish text-emerald-600"></i>
              Available Near You
            </h3>
            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-lg">
              {availableDonations.length} Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableDonations.length === 0 ? (
              <div className="col-span-full py-12 bg-white rounded-2xl border border-dashed border-slate-300 text-center space-y-2">
                <i className="fa-solid fa-hourglass-start text-3xl text-slate-300"></i>
                <p className="text-slate-500 font-medium">No active donations nearby at the moment.</p>
              </div>
            ) : (
              availableDonations.map((donation) => (
                <div key={donation.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <i className="fa-solid fa-utensils"></i>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase">
                      Expires {Math.max(0, Math.round((donation.expiryTime.getTime() - Date.now()) / (1000 * 60 * 60)))}h
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{donation.foodType}</h4>
                  <p className="text-sm text-slate-500 mb-4">{donation.quantity} • From {donation.pickupLocation.address.split(',')[0]}</p>
                  <button 
                    onClick={() => onClaim(donation.id)}
                    className="w-full bg-slate-900 hover:bg-emerald-600 text-white py-2 rounded-xl text-sm font-bold transition-all"
                  >
                    Claim Donation
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-list-check text-blue-600"></i>
            My Claims
          </h3>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {myDonations.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No active claims.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {myDonations.map((claim) => (
                  <div key={claim.id} className="p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">{claim.foodType}</span>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        claim.status === DonationStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {claim.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>{claim.pickupLocation.address.split(',')[0]}</span>
                    </div>
                    {claim.status === DonationStatus.CLAIMED && (
                      <div className="mt-2 py-2 px-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                        <span className="text-[10px] font-medium text-slate-600">Searching for delivery agent...</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="p-6 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl text-white shadow-xl">
             <h4 className="font-bold mb-2">Impact Summary</h4>
             <div className="flex items-end gap-2 mb-4">
               <span className="text-4xl font-black">120+</span>
               <span className="text-sm opacity-80 pb-1">Meals Received</span>
             </div>
             <p className="text-xs opacity-90 leading-relaxed">
               Your organization has helped save over 45kg of high-quality food from going to waste. Keep it up!
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiverDashboard;
