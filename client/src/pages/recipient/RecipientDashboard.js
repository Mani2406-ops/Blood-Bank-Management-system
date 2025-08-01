import React from 'react';

const RecipientDashboard = () => {
  // Dummy data for 2025
  const recipientStats = {
    totalRequests: 5,
    thisYear: 2,
    pendingRequests: 1,
    completedRequests: 4,
    bloodType: 'A+',
    emergencyContacts: 3
  };

  const recentRequests = [
    {
      id: 1,
      date: '2025-01-20',
      bloodType: 'A+',
      units: 2,
      hospital: 'City General Hospital',
      status: 'Pending',
      urgency: 'High'
    },
    {
      id: 2,
      date: '2025-01-15',
      bloodType: 'A+',
      units: 1,
      hospital: 'Central Medical Center',
      status: 'Completed',
      urgency: 'Medium'
    },
    {
      id: 3,
      date: '2024-12-10',
      bloodType: 'A+',
      units: 3,
      hospital: 'Regional Hospital',
      status: 'Completed',
      urgency: 'High'
    }
  ];

  const availableInventory = [
    {
      bloodType: 'A+',
      units: 45,
      status: 'Available',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'A-',
      units: 12,
      status: 'Low',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'B+',
      units: 38,
      status: 'Available',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'B-',
      units: 8,
      status: 'Critical',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'O+',
      units: 67,
      status: 'Available',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'O-',
      units: 15,
      status: 'Low',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'AB+',
      units: 22,
      status: 'Available',
      lastUpdated: '2025-01-25'
    },
    {
      bloodType: 'AB-',
      units: 5,
      status: 'Critical',
      lastUpdated: '2025-01-25'
    }
  ];

  const emergencyContacts = [
    {
      id: 1,
      name: 'Dr. Muthya Prasadh',
      hospital: 'City General Hospital',
      phone: '+91 9988003333 ',
      specialty: 'Emergency Medicine'
    },
    {
      id: 2,
      name: 'Dr.Kurra Lakshmi Swetha',
      hospital: 'Central Medical Center',
      phone: '+91 9999999999',
      specialty: 'Hematology'
    },
    {
      id: 3,
      name: 'Dr.Jasti Neeraja',
      hospital: 'Regional Hospital',
      phone: '+91 8888888888',
      specialty: 'Emergency Medicine'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Low': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Recipient Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome to your recipient dashboard. Here's your blood request overview for 2025.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{recipientStats.totalRequests}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Year (2025)</p>
              <p className="text-2xl font-bold text-gray-900">{recipientStats.thisYear}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Blood Type</p>
              <p className="text-2xl font-bold text-gray-900">{recipientStats.bloodType}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Emergency Contacts</p>
              <p className="text-2xl font-bold text-gray-900">{recipientStats.emergencyContacts}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Requests */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Blood Requests</h2>
          </div>
          <div className="p-6">
            {recentRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div>
                  <p className="font-medium text-gray-900">{request.date}</p>
                  <p className="text-sm text-gray-600">{request.hospital}</p>
                  <p className="text-sm text-gray-600">{request.units} units - {request.bloodType}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)} ml-2`}>
                    {request.urgency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Emergency Contacts</h2>
          </div>
          <div className="p-6">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className="py-3 border-b border-gray-100 last:border-b-0">
                <p className="font-medium text-gray-900">{contact.name}</p>
                <p className="text-sm text-gray-600">{contact.hospital}</p>
                <p className="text-sm text-gray-600">{contact.specialty}</p>
                <p className="text-sm text-blue-600">{contact.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blood Inventory */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Current Blood Inventory (2025)</h2>
          <p className="text-sm text-gray-600 mt-1">Last updated: {availableInventory[0].lastUpdated}</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {availableInventory.map((item) => (
              <div key={item.bloodType} className="text-center p-4 border border-gray-200 rounded-lg">
                <p className="text-lg font-bold text-gray-900">{item.bloodType}</p>
                <p className="text-2xl font-bold text-gray-900">{item.units}</p>
                <p className="text-sm text-gray-600">units</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)} mt-2`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipientDashboard; 