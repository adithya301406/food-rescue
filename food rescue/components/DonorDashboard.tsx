
import React, { useState } from 'react';
import { User, Donation, DonationStatus } from '../types';
import { validateDonation } from '../services/geminiService';

interface DonorDashboardProps {
  user: User;
  donations: Donation[];
  onPost: (donation: any) => void;
}

const DonorDashboard: React.FC<DonorDashboardProps> = ({ user, donations, onPost }) => {
  const [isPosting, setIsPosting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    expiryHours: 4,
    safetyConfirmed: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // AI Safety Check
    const validation = await validateDonation(formData.foodType);
    
    if (validation.isSafe) {
      onPost({
        donorId: user.id,
        foodType: formData.foodType,
        quantity: formData.quantity,
        expiryTime: new Date(Date.now() + 1000 * 60 * 60 * (validation.suggestedExpiryHours || formData.expiryHours)),
        pickupLocation: user.location,
        safetyConfirmed: formData.safetyConfirmed,
      });
      setIsPosting(false);
      setFormData({ foodType: '', quantity: '', expiryHours: 4, safetyConfirmed: false });
    } else {
      alert(`Safety Concern: ${validation.reasoning}`);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Donor Dashboard</h2>
          <p className="text-slate-500">Manage your food contributions and track pickups.</p>
        </div>
        <button
          onClick={() => setIsPosting(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-200 transition-all flex items-center gap-2"
        >
          <i className="fa-solid fa-plus"></i>
          Post New Donation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-emerald-600 mb-2">
            <i className="fa-solid fa-bowl-food text-2xl"></i>
          </div>
          <div className="text-3xl font-bold text-slate-900">{donations.length}</div>
          <div className="text-sm text-slate-500 font-medium">Total Donations</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-blue-600 mb-2">
            <i className="fa-solid fa-truck-fast text-2xl"></i>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {donations.filter(d => d.status === DonationStatus.PICKED_UP).length}
          </div>
          <div className="text-sm text-slate-500 font-medium">In Transit</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-amber-600 mb-2">
            <i className="fa-solid fa-clock text-2xl"></i>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {donations.filter(d => d.status === DonationStatus.PENDING).length}
          </div>
          <div className="text-sm text-slate-500 font-medium">Pending Claim</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Recent Contributions</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {donations.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No donations yet. Start by posting your first contribution!
            </div>
          ) : (
            donations.map((donation) => (
              <div key={donation.id} className="p-6 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                    <i className="fa-solid fa-box-open text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{donation.foodType}</h4>
                    <p className="text-sm text-slate-500">{donation.quantity} • Expires in {Math.max(0, Math.round((donation.expiryTime.getTime() - Date.now()) / (1000 * 60 * 60)))}h</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Status</p>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mt-1 ${
                      donation.status === DonationStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                      donation.status === DonationStatus.CLAIMED ? 'bg-blue-100 text-blue-700' :
                      donation.status === DonationStatus.PICKED_UP ? 'bg-indigo-100 text-indigo-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {donation.status}
                    </span>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 transition-colors">
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {isPosting && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">Post Food Donation</h3>
              <button onClick={() => setIsPosting(false)} className="text-slate-400 hover:text-slate-600"><i className="fa-solid fa-xmark"></i></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Food Description</label>
                <input 
                  type="text" 
                  placeholder="e.g. 5 Large Veg Pizzas, Pasta"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  value={formData.foodType}
                  onChange={(e) => setFormData({...formData, foodType: e.target.value})}
                  required
                />
                <p className="text-[10px] text-slate-500 mt-1">AI will validate safety and suggest shelf life.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Quantity</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 20 plates"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Pickup within (hrs)</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    value={formData.expiryHours}
                    onChange={(e) => setFormData({...formData, expiryHours: parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl">
                <input 
                  type="checkbox" 
                  id="safety"
                  className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  checked={formData.safetyConfirmed}
                  onChange={(e) => setFormData({...formData, safetyConfirmed: e.target.checked})}
                  required
                />
                <label htmlFor="safety" className="text-xs text-emerald-800 font-medium leading-relaxed">
                  I confirm the food is hygienically packed and safe for consumption.
                </label>
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? <><i className="fa-solid fa-spinner fa-spin"></i> Validating...</> : 'Confirm & Post'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonorDashboard;
