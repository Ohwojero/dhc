
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TrackingForm from '../components/TrackingForm';

const Hero: React.FC = () => (
  <div className="relative bg-secondary text-white py-20 md:py-32" style={{backgroundImage: `url(https://picsum.photos/1600/800?grayscale&blur=2)`}}>
    <div className="absolute inset-0 bg-black opacity-60"></div>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
        Delivering Speed, Reliability & Trust
      </h1>
      <p className="text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
        DHC is your partner for global logistics, offering seamless and efficient courier services worldwide.
      </p>
      <div className="max-w-3xl mx-auto">
        <TrackingForm />
      </div>
      <p className="mt-6 text-gray-200">
        Need to send a package? <Link to="/shipping" className="text-primary font-bold hover:underline">Get a free quote now!</Link>
      </p>
    </div>
  </div>
);

const ServiceCard: React.FC<{ icon: React.ReactElement; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-accent p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
        <div className="flex justify-center items-center mb-4 text-primary">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const ServicesOverview: React.FC = () => (
    <div className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">Our Core Services</h2>
                <p className="mt-4 text-lg text-gray-600">Tailored solutions for every shipping need.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ServiceCard 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.1S5.21 15.24 4.5 16.5z"/><path d="M19 8.5c.84-.71 2.3-.7 3.1-.05.8.65.84 2.11.05 3.1s-2.29 1.55-3.1.05c-.8-.65-.84-2.11-.05-3.1z"/><path d="M12.5 18.5L4 10l1.5-1.5 9.5 9.5L22 3l-1.5-1.5-9 9.5Z"/></svg>}
                    title="Express Delivery"
                    description="The fastest way to send your documents and parcels worldwide, with time-definite delivery."
                />
                <ServiceCard 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>}
                    title="Freight & Cargo"
                    description="Comprehensive air, sea, and road freight services for heavy or bulk shipments."
                />
                <ServiceCard 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14"/><path d="M18 22V8a2 2 0 0 0-2-2h-4"/><path d="M18 9h.01"/><path d="M6 13h.01"/><path d="M6 17h.01"/><path d="M12 6V4H8"/><path d="M12 22v-2a2 2 0 0 0-2-2H8"/></svg>}
                    title="Warehousing Solutions"
                    description="Secure storage, inventory management, and fulfillment services for your business."
                />
            </div>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const testimonials = [
        { quote: "DHC has transformed our supply chain. Their reliability and customer service are second to none.", author: "John Doe, CEO of Innovate Inc." },
        { quote: "The real-time tracking is incredibly accurate. I always know where my packages are.", author: "Jane Smith, E-commerce Store Owner" },
        { quote: "For international shipping, DHC is our go-to partner. They handle customs seamlessly.", author: "Carlos Rodriguez, Global Exports" },
    ];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
        }, 5000);
        return () => clearTimeout(timer);
    }, [current, testimonials.length]);
    
    return (
        <div className="py-16 bg-accent">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mb-8">What Our Clients Say</h2>
                <div className="relative h-48 flex items-center justify-center">
                   {testimonials.map((testimonial, index) => (
                       <div key={index} className={`absolute w-full transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}>
                           <p className="text-xl italic text-gray-700 max-w-3xl mx-auto">"{testimonial.quote}"</p>
                           <p className="mt-4 font-bold text-primary">- {testimonial.author}</p>
                       </div>
                   ))}
                </div>
            </div>
        </div>
    );
};

const Partners: React.FC = () => (
    <div className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-gray-500 font-bold text-lg mb-6">Trusted by Leading Global Brands</h3>
            <div className="flex justify-center items-center space-x-8 md:space-x-12 flex-wrap">
                {[...Array(5)].map((_, i) => (
                    <img key={i} src={`https://picsum.photos/120/60?grayscale&random=${i}`} alt={`Partner ${i+1}`} className="h-8 md:h-10 opacity-60 hover:opacity-100 transition-opacity" />
                ))}
            </div>
        </div>
    </div>
);


const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <ServicesOverview />
      <Testimonials />
      <Partners />
    </div>
  );
};

export default HomePage;