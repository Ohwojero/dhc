

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

interface TrackingFormProps {
    initialValue?: string;
}

const TrackingForm: React.FC<TrackingFormProps> = ({ initialValue = '' }) => {
  const [trackingId, setTrackingId] = useState(initialValue);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      navigate(`/track?id=${trackingId.trim().toUpperCase()}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="relative flex items-center shadow-lg rounded-full overflow-hidden">
        <input
          type="text"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          placeholder="Enter your tracking ID"
          className="w-full h-16 pl-8 pr-32 text-lg text-gray-700 focus:outline-none"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white font-bold h-12 px-8 rounded-full flex items-center justify-center hover:bg-red-700 transition duration-300 ease-in-out transform hover:scale-105"
        >
          <SearchIcon className="h-5 w-5 mr-2" />
          Track
        </button>
      </div>
    </form>
  );
};

export default TrackingForm;