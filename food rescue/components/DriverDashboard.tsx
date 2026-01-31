
import React from 'react';
import { User, Donation, DonationStatus } from '../types';

interface DriverDashboardProps {
  user: User;
  activeDeliveries: Donation[];
  onUpdateStatus: (id: string, updates: Partial<Donation>) => void;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ user, activeDeliveries, onUpdateStatus }) => {
  const handleAction = (donation: Donation) => {
    if (!donation.driverId) {
      onUpdateStatus(donation.id, { driverId: user.id });
    } else if (donation.status === DonationStatus.CLAIMED) {
      onUpdateStatus(donation.id, { status: DonationStatus.PICKED_UP });
    } else if (donation.status === DonationStatus.PICKED_UP) {
      onUpdateStatus(donation.id, { status: DonationStatus.DELIVERED });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Delivery Dashboard</h2>
          <p className="text-slate-500">Pick up food and deliver hope.</p>
        </div>
        <div className="bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></div>
          <span className="text-xs font-bold text-emerald-700">Online</span>
        </div>
      </div>

      <div className="space-y-4">
        {activeDeliveries.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-200">
            <i className="fa-solid fa-map-location-dot text-4xl text-slate-200 mb-4"></i>
            <p className="text-slate-500 font-medium">No delivery requests currently available.</p>
          </div>
        ) : (
          activeDeliveries.map((delivery) => (
            <div key={delivery.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{delivery.foodType}</h3>
                    <p className="text-sm text-slate-500">{delivery.quantity}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    delivery.status === DonationStatus.CLAIMED ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'
                  }`}>
                    {delivery.status === DonationStatus.CLAIMED ? 'Ready for Pickup' : 'In Transit'}
                  </span>
                </div>

                <div className="space-y-6 relative">
                  <div className="absolute left-2.5 top-2.5 bottom-2.5 w-0.5 bg-slate-100 border-l-2 border-dotted border-slate-300"></div>
                  
                  <div className="flex gap-4 relative">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-emerald-50 flex-shrink-0 z-10"></div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pickup Point</p>
                      <p className="text-sm font-semibold text-slate-800">{delivery.pickupLocation.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 relative">
                    <div className="w-5 h-5 rounded-full bg-blue-500 ring-4 ring-blue-50 flex-shrink-0 z-10"></div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Drop Location</p>
                      <p className="text-sm font-semibold text-slate-800">{delivery.deliveryLocation?.address || 'Receiver waiting...'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => handleAction(delivery)}
                  className={`w-full py-3 rounded-2xl font-bold transition-all shadow-lg ${
                    !delivery.driverId 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
                      : delivery.status === DonationStatus.CLAIMED
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
                      : 'bg-slate-900 hover:bg-black text-white'
                  }`}
                >
                  {!delivery.driverId 
                    ? 'Accept Delivery Task' 
                    : delivery.status === DonationStatus.CLAIMED 
                    ? 'Confirm Pickup' 
                    : 'Confirm Delivery Complete'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
