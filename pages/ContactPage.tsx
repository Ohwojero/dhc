
import React from 'react';

const ContactInfoItem: React.FC<{ icon: React.ReactElement; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-primary text-white rounded-full">
            {icon}
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-bold text-secondary">{title}</h3>
            <p className="mt-1 text-gray-600">{children}</p>
        </div>
    </div>
);

const ContactPage: React.FC = () => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you shortly.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      <div className="bg-secondary py-20 text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-extrabold">Get In Touch</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">We're here to help. Contact us with any questions or for support with your shipments.</p>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                 <ContactInfoItem 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>} 
                    title="Our Address"
                >
                    123 Global Way, <br/>Metropolis, 10101
                </ContactInfoItem>
                 <ContactInfoItem 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0Z"/><path d="M12 7v5l3 1.5"/><path d="M22 12A10 10 0 1 0 12 22v-2a8 8 0 1 1 8-8Z"/></svg>} 
                    title="Email Us"
                >
                    <a href="mailto:support@dhc.com" className="hover:text-primary">support@dhc.com</a>
                </ContactInfoItem>
                 <ContactInfoItem 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>} 
                    title="Call Us"
                >
                    +1 (800) 555-0199
                </ContactInfoItem>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-accent p-8 rounded-lg shadow-lg">
                <div>
                    <h2 className="text-3xl font-bold text-secondary mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="name" id="name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" name="email" id="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                            </div>
                        </div>
                         <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                            <input type="text" name="subject" id="subject" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea id="message" name="message" rows={5} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full md:w-auto bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition duration-300">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
                <div className="h-64 lg:h-full rounded-lg overflow-hidden">
                     <iframe 
                        className="w-full h-full"
                        src="https://maps.google.com/maps?q=123%20Global%20Way%2C%20Metropolis&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        frameBorder="0" scrolling="no" marginHeight={0} marginWidth={0}
                        title="Google Map of our location"
                        loading="lazy"
                        >
                    </iframe>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;