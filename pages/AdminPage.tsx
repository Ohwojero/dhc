
import React, { useState } from 'react';
import { Shipment, TrackingStatus, TrackingEvent } from '../types';

interface AdminPageProps {
  addShipment: (shipment: Shipment) => void;
  updateShipment: (shipment: Shipment) => void;
  shipments: Record<string, Shipment>;
}

const InputField: React.FC<{ label: string; id: string; type?: string; placeholder?: string; required?: boolean; defaultValue?: string; disabled?: boolean; }> = 
({ label, id, type = "text", placeholder, required = true, defaultValue, disabled = false }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={id} name={id} placeholder={placeholder} required={required} defaultValue={defaultValue} disabled={disabled}
               className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm disabled:bg-gray-100" />
    </div>
);

const TextAreaField: React.FC<{ label: string; id: string; placeholder?: string; required?: boolean; defaultValue?: string; rows?: number }> = 
({ label, id, placeholder, required = true, defaultValue, rows = 3 }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea id={id} name={id} placeholder={placeholder} required={required} defaultValue={defaultValue} rows={rows}
                  className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
    </div>
);

const Section: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
    <div className="bg-accent p-8 rounded-lg shadow-lg mt-10">
        <h2 className="text-2xl font-bold mb-6 text-secondary">{title}</h2>
        {children}
    </div>
);


const AdminPage: React.FC<AdminPageProps> = ({ addShipment, updateShipment, shipments }) => {
    const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    // States for searching/updating
    const [searchId, setSearchId] = useState('');
    const [foundShipment, setFoundShipment] = useState<Shipment | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const shipment = shipments[searchId.toUpperCase()];
        if (shipment) {
            setFoundShipment(shipment);
            setNotification(null);
        } else {
            setFoundShipment(null);
            setNotification({type: 'error', message: `Shipment with ID ${searchId} not found.`});
        }
    };

    const handleClearSearch = () => {
        setSearchId('');
        setFoundShipment(null);
        setNotification(null);
    }
    
    const generateTrackingId = () => {
        const randomNumber = Math.floor(100000000 + Math.random() * 900000000);
        return `DHC${randomNumber}`;
    };

    const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        const id = generateTrackingId();
        const today = new Date();
        
        const newShipment: Shipment = {
            id,
            status: TrackingStatus.Pending,
            origin: formData.get('origin') as string,
            destination: formData.get('destination') as string,
            estimatedDelivery: formData.get('estimatedDelivery') as string,
            weight: `${formData.get('weight')} kg`,
            dimensions: `${formData.get('length')}x${formData.get('width')}x${formData.get('height')} cm`,
            description: formData.get('description') as string,
            remark: formData.get('remark') as string,
            registrationDate: today.toISOString().split('T')[0],
            sender: {
                name: formData.get('senderName') as string,
                address: formData.get('senderAddress') as string,
                phone: formData.get('senderPhone') as string,
                email: formData.get('senderEmail') as string,
            },
            receiver: {
                name: formData.get('receiverName') as string,
                address: formData.get('receiverAddress') as string,
                phone: formData.get('receiverPhone') as string,
                email: formData.get('receiverEmail') as string,
            },
            history: [
                {
                    date: today.toISOString().split('T')[0],
                    time: today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
                    location: formData.get('origin') as string,
                    status: 'Shipment information received by DHC',
                },
            ],
        };
        
        setTimeout(() => {
            addShipment(newShipment);
            setNotification({type: 'success', message: `New shipment created! Tracking ID: ${id}`});
            (e.target as HTMLFormElement).reset();
            setIsLoading(false);
        }, 1000);
    };

    const handleUpdateHistorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!foundShipment) return;

        const form = e.currentTarget;
        const formData = new FormData(form);
        const eventDate = formData.get('eventDate') as string;
        const eventTime = formData.get('eventTime') as string;

        const newEvent: TrackingEvent = {
            date: eventDate,
            time: new Date(`${eventDate}T${eventTime}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
            location: formData.get('eventLocation') as string,
            status: formData.get('eventStatus') as string,
        };

        const updatedShipment = {
            ...foundShipment,
            status: formData.get('shipmentStatus') as TrackingStatus,
            remark: formData.get('remark') as string,
            history: [...foundShipment.history, newEvent],
        };
        
        updateShipment(updatedShipment);
        setFoundShipment(updatedShipment);
        setNotification({type: 'success', message: `Shipment ${foundShipment.id} updated successfully.`});
        
        // Manually reset only the event fields to their defaults for better UX
        (form.elements.namedItem('eventLocation') as HTMLInputElement).value = '';
        (form.elements.namedItem('eventStatus') as HTMLInputElement).value = '';
        (form.elements.namedItem('eventDate') as HTMLInputElement).value = getCurrentDate();
        (form.elements.namedItem('eventTime') as HTMLInputElement).value = getCurrentTime();
    };

    const getCurrentDate = () => new Date().toISOString().split('T')[0];
    const getCurrentTime = () => new Date().toTimeString().substring(0,5);

    return (
        <div className="bg-gray-100 py-12 md:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-secondary">Admin Dashboard</h1>
                        <p className="mt-4 text-lg text-gray-600">Manage shipments and tracking information.</p>
                    </div>

                    {notification && (
                        <div className={`border-l-4 p-4 mb-6 rounded-md ${notification.type === 'success' ? 'bg-green-100 border-green-500 text-green-700' : 'bg-red-100 border-red-500 text-red-700'}`} role="alert">
                            <p className="font-bold">{notification.type === 'success' ? 'Success!' : 'Error'}</p>
                            <p>{notification.message}</p>
                        </div>
                    )}
                    
                    <div className="bg-accent p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-6 text-secondary">Update Existing Shipment</h2>
                        <form onSubmit={handleSearch} className="flex items-end gap-4">
                           <div className='flex-grow'>
                               <label htmlFor="searchId" className="block text-sm font-medium text-gray-700">Tracking ID</label>
                               <input id="searchId" value={searchId} onChange={e => setSearchId(e.target.value)} placeholder='Enter Tracking ID to update' required className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/>
                           </div>
                            <button type="submit" className="bg-secondary text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-800 transition">Search</button>
                            {foundShipment && <button type="button" onClick={handleClearSearch} className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition">Clear</button>}
                        </form>
                    </div>

                    {foundShipment ? (
                        <Section title={`Updating Shipment: ${foundShipment.id}`}>
                            <form onSubmit={handleUpdateHistorySubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="shipmentStatus" className="block text-sm font-medium text-gray-700">Current Shipment Status</label>
                                    <select id="shipmentStatus" name="shipmentStatus" defaultValue={foundShipment.status} required className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                                        {Object.values(TrackingStatus).map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <TextAreaField 
                                    label="Package Remark (Optional)" 
                                    id="remark" 
                                    placeholder="e.g., Fragile, Handle with care" 
                                    required={false} 
                                    defaultValue={foundShipment.remark || ''} 
                                    rows={2} 
                                />
                                <div className='border-t pt-6'>
                                    <h3 className="text-lg font-medium text-gray-800 mb-2">Add New History Event</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="Event Location" id="eventLocation" placeholder="e.g., Chicago, IL" />
                                        <InputField label="Event Status" id="eventStatus" placeholder="e.g., Arrived at Sort Facility" />
                                        <InputField label="Event Date" id="eventDate" type="date" defaultValue={getCurrentDate()} />
                                        <InputField label="Event Time" id="eventTime" type="time" defaultValue={getCurrentTime()} />
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-700 transition">Add Event & Update Status</button>
                                </div>
                            </form>
                             <p className='text-center text-sm text-gray-500 mt-6'>Note: Editing full shipment details (sender, receiver, etc.) is not yet implemented in this UI.</p>
                        </Section>
                    ) : (
                        <Section title="Register New Shipment">
                            <form onSubmit={handleRegisterSubmit} className="space-y-8">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Location Info</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="Origin" id="origin" placeholder="e.g., Los Angeles, CA" />
                                        <InputField label="Destination" id="destination" placeholder="e.g., New York, NY" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Sender Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="Sender Name" id="senderName" placeholder="John Doe" />
                                        <TextAreaField label="Sender Address" id="senderAddress" placeholder="123 Main St..." />
                                        <InputField label="Sender Phone" id="senderPhone" type="tel" placeholder="+1-555-123-4567" />
                                        <InputField label="Sender Email" id="senderEmail" type="email" placeholder="sender@example.com" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Receiver Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="Receiver Name" id="receiverName" placeholder="Jane Smith" />
                                        <TextAreaField label="Receiver Address" id="receiverAddress" placeholder="456 Oak Ave..." />
                                        <InputField label="Receiver Phone" id="receiverPhone" type="tel" placeholder="+1-555-765-4321" />
                                        <InputField label="Receiver Email" id="receiverEmail" type="email" placeholder="receiver@example.com" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Package & Delivery Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputField label="Estimated Delivery Date" id="estimatedDelivery" type="date" />
                                        <InputField label="Package Description" id="description" placeholder="e.g., Electronics, Books" />
                                    </div>
                                    <div className="mt-6">
                                        <TextAreaField label="Package Remark (Optional)" id="remark" placeholder="e.g., Fragile, Handle with care" required={false} rows={2} />
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                                       <InputField label="Weight (kg)" id="weight" type="number" placeholder="5.2" />
                                       <InputField label="Length (cm)" id="length" type="number" placeholder="30" />
                                       <InputField label="Width (cm)" id="width" type="number" placeholder="20" />
                                       <InputField label="Height (cm)" id="height" type="number" placeholder="15" />
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" disabled={isLoading} className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-700 transition disabled:bg-gray-400">
                                        {isLoading ? 'Registering...' : 'Register Package'}
                                    </button>
                                </div>
                            </form>
                        </Section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPage;