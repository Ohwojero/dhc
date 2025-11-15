
import React, { useState } from 'react';

interface QuoteDetails {
  price: number;
  eta: string;
}

const InputField: React.FC<{ label: string; id: string; type?: string; placeholder: string }> = ({ label, id, type = "text", placeholder }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={id} name={id} placeholder={placeholder} required className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
    </div>
);

const ShippingPage: React.FC = () => {
  const [quote, setQuote] = useState<QuoteDetails | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setQuote(null);
    
    const formData = new FormData(form);
    const weight = parseFloat(formData.get('weight') as string) || 1;
    const length = parseFloat(formData.get('length') as string) || 10;
    const width = parseFloat(formData.get('width') as string) || 10;
    const height = parseFloat(formData.get('height') as string) || 10;
    const speed = formData.get('speed') as string;

    const volume = length * width * height;
    const basePrice = 10;
    const weightFactor = 2.5;
    const volumeFactor = 0.005;
    const speedMultiplier = speed === 'express' ? 1.8 : 1;

    const calculatedPrice = (basePrice + (weight * weightFactor) + (volume * volumeFactor)) * speedMultiplier;
    
    const today = new Date();
    const deliveryDate = new Date(today);
    if (speed === 'express') {
        deliveryDate.setDate(today.getDate() + 2);
    } else {
        deliveryDate.setDate(today.getDate() + 7);
    }
    const eta = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    setTimeout(() => {
        setQuote({ price: calculatedPrice, eta });
        setLoading(false);
    }, 1500);

    form.reset();
  };
  
  const handleBookShipment = () => {
    if (!quote) return;
    alert("This feature is for demonstration purposes and is not yet connected to a live booking system.");
  };

  return (
    <div className="bg-gray-100 py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary">Get a Shipping Quote</h1>
            <p className="mt-4 text-lg text-gray-600">Fast, easy, and transparent pricing for your shipping needs.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3 bg-accent p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-secondary">Shipment Details</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Pickup Location" id="pickup" placeholder="e.g., New York, USA" />
                        <InputField label="Delivery Location" id="delivery" placeholder="e.g., London, UK" />
                    </div>
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-medium text-gray-800 mb-2">Package Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                           <InputField label="Weight (kg)" id="weight" type="number" placeholder="0.5" />
                           <InputField label="Length (cm)" id="length" type="number" placeholder="30" />
                           <InputField label="Width (cm)" id="width" type="number" placeholder="20" />
                           <InputField label="Height (cm)" id="height" type="number" placeholder="10" />
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-medium text-gray-800 mb-2">Delivery Speed</h3>
                        <div className="flex space-x-4">
                            <label className="flex items-center p-4 border rounded-lg cursor-pointer has-[:checked]:bg-orange-50 has-[:checked]:border-primary">
                                <input type="radio" name="speed" value="standard" defaultChecked className="h-4 w-4 text-primary focus:ring-primary border-gray-300"/>
                                <span className="ml-3 text-sm font-medium text-gray-700">Standard</span>
                            </label>
                             <label className="flex items-center p-4 border rounded-lg cursor-pointer has-[:checked]:bg-orange-50 has-[:checked]:border-primary">
                                <input type="radio" name="speed" value="express" className="h-4 w-4 text-primary focus:ring-primary border-gray-300"/>
                                <span className="ml-3 text-sm font-medium text-gray-700">Express</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <button type="submit" disabled={loading} className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-700 transition duration-300 disabled:bg-gray-400">
                            {loading ? 'Calculating...' : 'Calculate Price'}
                        </button>
                    </div>
                </form>
            </div>
            <div className="lg:col-span-2">
                <div className="bg-accent p-8 rounded-lg shadow-lg sticky top-28">
                    <h2 className="text-2xl font-bold mb-4 text-secondary">Your Quote</h2>
                    {loading && (
                        <div className="text-center py-10">
                             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                             <p className="mt-4 text-gray-600">Finding the best price...</p>
                        </div>
                    )}
                    {!loading && quote && (
                        <div className="space-y-4">
                            <div className="text-center">
                                <p className="text-gray-600 text-lg">Estimated Price</p>
                                <p className="text-5xl font-extrabold text-primary">${quote.price.toFixed(2)}</p>
                            </div>
                             <div className="text-center border-t pt-4">
                                <p className="text-gray-600 text-lg">Estimated Arrival</p>
                                <p className="text-2xl font-bold text-secondary">{quote.eta}</p>
                            </div>
                            <button onClick={handleBookShipment} className="w-full bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition duration-300 mt-4">Done</button>
                        </div>
                    )}
                    {!loading && !quote && (
                         <div className="text-center py-10">
                            <p className="text-gray-500">Fill out the form to see your estimated shipping cost and delivery date.</p>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPage;