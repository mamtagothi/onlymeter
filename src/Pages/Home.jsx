import React from 'react';
import StatCard from '../Components/StateCard';
import BookingChart from '../Components/BookingChart';
import UserChart from '../Components/UserChart';
import RecentBookings from '../Components/RecentBooking';
import RecentUsers from '../Components/RecentUser';
 
// Importing icons from react-icons
import { FaUsers, FaUserTie, FaDollarSign, FaMoneyBillWave } from 'react-icons/fa';
 
const Home = () => {
  return (
    <div className=" bg-gray-100 min-h-screen " >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
     
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          icon={<FaUsers size={24} className="text-blue-500" />}
          title="Total Passengers"
          value="1303"
          color="bg-blue-100"
        />
        <StatCard
          icon={<FaUserTie size={24} className="text-green-500" />}
          title="Total Drivers"
          value="1859"
          color="bg-green-100"
        />
        <StatCard
          icon={<FaDollarSign size={24} className="text-yellow-500" />}
          title="Today's Earning"
          value="₹0.00"
          color="bg-yellow-100"
        />
        <StatCard
          icon={<FaMoneyBillWave size={24} className="text-red-500" />}
          title="Total Earning"
          value="₹16078.77"
          color="bg-red-100"
        />
      </div>
 
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        <div className="lg:col-span-3">
          <BookingChart />
        </div>
        <div className="lg:col-span-2">
          <UserChart />
        </div>
      </div>
     
      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3">
       
        <RecentBookings />
        </div>
          <div className="lg:col-span-2">
        <RecentUsers />
        </div>
        </div>
    </div>
  );
};
 
export default Home;