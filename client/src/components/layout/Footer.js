import React from 'react';
import { HeartIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <HeartIcon className="w-5 h-5 text-red-600" />
            <span className="text-gray-600 font-medium">Blood Bank Management System</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer; 