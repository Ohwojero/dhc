
import React from 'react';

interface Service {
    title: string;
    description: string;
    longDescription: string;
    icon: React.ReactElement;
}

const servicesData: Service[] = [
    {
        title: "Domestic Delivery",
        description: "Reliable and swift delivery within your country.",
        longDescription: "Our comprehensive domestic network ensures your parcels reach any corner of the country with speed and security. We offer same-day, next-day, and standard delivery options to fit your schedule and budget.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
    },
    {
        title: "International Shipping",
        description: "Connecting your business to the world.",
        longDescription: "Navigate the complexities of global trade with ease. We handle customs clearance, international regulations, and provide end-to-end tracking for your shipments, ensuring they arrive safely and on time, anywhere in the world.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
    },
    {
        title: "Express Delivery",
        description: "When time is of the essence, we deliver.",
        longDescription: "Our premium Express Delivery service guarantees the fastest possible transit times. Ideal for urgent documents, medical supplies, and high-value goods, with real-time tracking and delivery confirmation.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
    },
    {
        title: "Freight & Cargo",
        description: "Heavy lifting for your large-scale shipments.",
        longDescription: "Whether by air, sea, or land, our freight solutions are designed for your heaviest and bulkiest shipments. We offer tailored logistics for industrial equipment, bulk commodities, and oversized cargo.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
    },
    {
        title: "E-commerce Logistics",
        description: "Powering your online business with seamless fulfillment.",
        longDescription: "From inventory management and warehousing to picking, packing, and last-mile delivery, we provide end-to-end e-commerce solutions that scale with your business and delight your customers.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1v5l4 4"/><path d="M3.5 10.5a7 7 0 1 0 0-5 7 7 0 0 0 0 5Z"/><path d="m21 21-5-5"/><path d="m18.5 13.5a7 7 0 1 0 0 5 7 7 0 0 0 0-5Z"/></svg>
    },
    {
        title: "Warehousing",
        description: "Secure, flexible, and efficient storage solutions.",
        longDescription: "Our state-of-the-art warehouses offer secure storage for your goods. With flexible terms and value-added services like inventory control and order fulfillment, we are your strategic logistics partner.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
    },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-accent rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
        <div className="p-8">
            <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 text-primary">{service.icon}</div>
                <div>
                    <h3 className="text-2xl font-bold text-secondary">{service.title}</h3>
                    <p className="text-gray-500 mt-1">{service.description}</p>
                </div>
            </div>
            <p className="text-gray-600 mt-6">{service.longDescription}</p>
        </div>
    </div>
);


const ServicesPage: React.FC = () => {
  return (
    <div>
        <div className="bg-secondary py-20 text-white text-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
                <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">Comprehensive logistics solutions designed to meet the unique needs of your business.</p>
            </div>
        </div>
        <div className="bg-gray-100 py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ServicesPage;