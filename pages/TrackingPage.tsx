
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Shipment, TrackingStatus, TrackingEvent } from '../types';
import TrackingForm from '../components/TrackingForm';

const StatusBadge: React.FC<{ status: TrackingStatus }> = ({ status }) => {
  const baseClasses = "px-4 py-1 text-sm font-semibold rounded-full";
  const statusClasses = {
    [TrackingStatus.Delivered]: "bg-green-100 text-green-800",
    [TrackingStatus.InTransit]: "bg-blue-100 text-blue-800",
    [TrackingStatus.OutForDelivery]: "bg-yellow-100 text-yellow-800",
    [TrackingStatus.Pending]: "bg-gray-100 text-gray-800",
    [TrackingStatus.Exception]: "bg-red-100 text-red-800",
  };
  return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const TimelineItem: React.FC<{ event: TrackingEvent; isLast: boolean }> = ({ event, isLast }) => (
    <div className="relative pl-8 sm:pl-32 py-6 group">
        <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-200 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-primary after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
            <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-white bg-primary rounded-full">{event.date.substring(5)}</time>
            <div className="text-xl font-bold text-secondary">{event.status}</div>
        </div>
        <div className="text-slate-500">{event.location} at {event.time}</div>
    </div>
);

const DetailCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-bold text-secondary mb-2">{title}</h4>
        <div className="text-gray-600 space-y-1">{children}</div>
    </div>
);


const TrackingResults: React.FC<{ shipment: Shipment }> = ({ shipment }) => {
  const progressPercentage = {
    [TrackingStatus.Pending]: 10,
    [TrackingStatus.InTransit]: 50,
    [TrackingStatus.OutForDelivery]: 80,
    [TrackingStatus.Delivered]: 100,
    [TrackingStatus.Exception]: 50,
  }[shipment.status];

  const sortedHistory = [...shipment.history].sort((a, b) => new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime());
  const latestEventLocation = sortedHistory.length > 0 ? sortedHistory[0].location : shipment.destination;

  return (
    <div className="bg-accent p-6 md:p-8 rounded-lg shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b pb-6">
        <div>
          <h2 className="text-2xl font-bold text-secondary">Tracking ID: {shipment.id}</h2>
          <p className="text-gray-500">Registered on: {new Date(shipment.registrationDate).toDateString()}</p>
        </div>
        <div className="mt-4 md:mt-0">
          <StatusBadge status={shipment.status} />
        </div>
      </div>

      <div className="mb-8">
        <div className='flex justify-between items-baseline mb-2'>
            <h3 className="font-bold text-lg">Shipment Progress</h3>
            <p className="text-sm text-gray-600 font-medium">Estimated Delivery: {shipment.estimatedDelivery.startsWith('20') ? new Date(shipment.estimatedDelivery).toDateString() : shipment.estimatedDelivery}</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-primary h-4 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Origin</span>
            <span>In Transit</span>
            <span>Destination</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DetailCard title="Sender Information">
          <p><strong>{shipment.sender.name}</strong></p>
          <p>{shipment.sender.address}</p>
          <p>Email: {shipment.sender.email}</p>
          <p>Phone: {shipment.sender.phone}</p>
        </DetailCard>
        <DetailCard title="Receiver Information">
          <p><strong>{shipment.receiver.name}</strong></p>
          <p>{shipment.receiver.address}</p>
          <p>Email: {shipment.receiver.email}</p>
          <p>Phone: {shipment.receiver.phone}</p>
        </DetailCard>
        <DetailCard title="Package Details">
          <p><strong>Description:</strong> {shipment.description}</p>
          <p><strong>Weight:</strong> {shipment.weight}</p>
          <p><strong>Dimensions:</strong> {shipment.dimensions}</p>
        </DetailCard>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t">
        <div>
            <h3 className="text-xl font-bold text-secondary mb-4">Shipment History</h3>
            {shipment.remark && (
                <div className="mb-6 p-4 bg-orange-100 border-l-4 border-primary rounded-r-lg" role="alert">
                    <p className="font-bold text-secondary">Special Instructions</p>
                    <p className="text-gray-700">{shipment.remark}</p>
                </div>
            )}
            <div>
            {sortedHistory.map((event, index, arr) => (
                <TimelineItem key={index} event={event} isLast={index === arr.length - 1} />
            ))}
            </div>
        </div>
        <div className="h-96 lg:h-full">
            <h3 className="text-xl font-bold text-secondary mb-4">Latest Location</h3>
            <iframe
                width="100%"
                height="100%"
                className="rounded-lg shadow-md"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(latestEventLocation)}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                frameBorder="0" scrolling="no" marginHeight={0} marginWidth={0}
                title={`Map of ${latestEventLocation}`}
                loading="lazy"
            ></iframe>
        </div>
      </div>
    </div>
  );
};

interface TrackingPageProps {
  shipments: Record<string, Shipment>;
}

const TrackingPage: React.FC<TrackingPageProps> = ({ shipments }) => {
  const [searchParams] = useSearchParams();
  const [shipment, setShipment] = useState<Shipment | null | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const trackingId = searchParams.get('id');

  useEffect(() => {
    if (trackingId) {
      setIsLoading(true);
      // Simulate network delay for loader visibility
      setTimeout(() => {
        const foundShipment = shipments[trackingId.toUpperCase()];
        setShipment(foundShipment || null);
        setIsLoading(false);
      }, 500);
    } else {
      setShipment(undefined);
      setIsLoading(false);
    }
  }, [trackingId, shipments]);

  return (
    <div className="bg-gray-100 py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary">Track Your Package</h1>
            <p className="mt-4 text-lg text-gray-600">Enter your tracking ID to see the latest status of your shipment.</p>
          </div>
          <div className="mb-10">
            <TrackingForm initialValue={trackingId || ''} />
          </div>

          {isLoading && (
            <div className="text-center p-8 bg-accent rounded-lg shadow-lg flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="ml-4 text-lg text-gray-600">Searching for shipment...</p>
            </div>
          )}

          {!isLoading && trackingId && shipment === null && (
            <div className="text-center p-8 bg-accent rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-red-600">Tracking ID Not Found</h3>
                <p className="mt-2 text-gray-600">Please check the tracking ID and try again.</p>
            </div>
          )}

          {!isLoading && shipment && <TrackingResults shipment={shipment} />}
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;