"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function formatDate(date: Date): { dayName: string; date: string } {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return {
    dayName,
    date: `${day} ${month} ${year}`
  };
}

export default function Settings() {
  const [name, setName] = useState("User Random");
  const [password, setPassword] = useState("");
  const { dayName, date: dateStr } = formatDate(new Date());
  const profileCompletion = 75;

  const handleSave = () => {
    console.log("Saving settings...", { name, password });
  };

  const handleLogout = () => {
    console.log("Logging out...");
  };

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (profileCompletion / 100) * circumference;

  return (
    <div className="flex h-screen bg-gray-50 w-full overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden w-full min-w-0">
        {/* Settings Section */}
        <div className="flex-1 overflow-auto p-4 sm:p-5 md:p-6 lg:p-8 w-full min-w-0">
          <div className="mb-6 sm:mb-7 md:mb-8">
            <h1 className="text-2xl sm:text-2.5xl md:text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>Settings</h1>
            <p className="text-sm">
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#64C882' }}>{dayName}</span>
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#AAAAAA' }}>, {dateStr}</span>
            </p>
          </div>

          <div className="w-full max-w-2xl">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="User Random"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg"
              />
              <p className="text-sm text-gray-500 mt-2">
                Your password is between 4 and 12 characters
              </p>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-16 h-11 rounded-md font-medium"
              >
                Save
              </Button>
            </div>
          </div>
        </div>

        {/* My Profile Sidebar */}
        <div className="w-full sm:w-64 md:w-72 lg:w-80 bg-white p-6 sm:p-7 md:p-8 overflow-auto flex flex-col flex-shrink-0">
          <h2 className="text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>My Profile</h2>
          <p className="text-green-600 text-sm mb-8" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>
            {profileCompletion}% completed your profile
          </p>

          {/* Circular Progress */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="transform -rotate-90 w-32 h-32" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={40}
                stroke="#e5e7eb"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r={40}
                stroke="#22c55e"
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-lg mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>User R.</h3>
            <p className="text-sm text-gray-500" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Developer at White Digital</p>
          </div>

          <div className="mt-auto">
            <Button
              className="w-full bg-red-500 hover:bg-red-600 text-white h-11 rounded-md font-medium"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
