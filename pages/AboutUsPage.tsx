
import React from 'react';

const TeamMemberCard: React.FC<{ name: string; title: string; imageUrl: string }> = ({ name, title, imageUrl }) => (
    <div className="text-center">
        <img src={imageUrl} alt={name} className="w-40 h-40 mx-auto rounded-full object-cover mb-4 shadow-lg" />
        <h3 className="text-xl font-bold text-secondary">{name}</h3>
        <p className="text-primary">{title}</p>
    </div>
);

const AboutUsPage: React.FC = () => {
  const teamMembers = [
      { name: 'Alice Johnson', title: 'Chief Executive Officer', imageUrl: 'https://picsum.photos/200/200?random=1' },
      { name: 'David Chen', title: 'Chief Operations Officer', imageUrl: 'https://picsum.photos/200/200?random=2' },
      { name: 'Maria Garcia', title: 'Chief Financial Officer', imageUrl: 'https://picsum.photos/200/200?random=3' },
      { name: 'Ben Carter', title: 'Head of Global Logistics', imageUrl: 'https://picsum.photos/200/200?random=4' },
  ];

  return (
    <div>
      <div className="bg-secondary py-20 text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-extrabold">About DHC Courier</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">Connecting the world, one delivery at a time. Discover our journey, our mission, and the people who make it happen.</p>
        </div>
      </div>

      <div className="py-16 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-secondary mb-4">Our Mission</h2>
                    <p className="text-gray-600 leading-relaxed">
                        To provide the most reliable, efficient, and technologically advanced logistics solutions globally. We are committed to exceeding customer expectations, fostering innovation, and operating with integrity and a deep sense of responsibility towards our clients, employees, and the communities we serve.
                    </p>
                </div>
                 <div>
                    <h2 className="text-3xl font-bold text-secondary mb-4">Our History</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Founded in 2005 with a single van and a big dream, DHC has grown from a local courier into a global logistics powerhouse. Our journey is built on a foundation of customer-centric service and a relentless pursuit of excellence. Today, we operate in over 220 countries, powered by a dedicated team and cutting-edge technology.
                    </p>
                </div>
            </div>
        </div>
      </div>

      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-secondary mb-4">Our Global Reach</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                With a network spanning every continent, we have the capacity and expertise to handle your shipping needs, no matter where they are.
            </p>
            <img src="https://picsum.photos/1200/600?grayscale&random=map" alt="Global map" className="mx-auto rounded-lg shadow-md" />
        </div>
      </div>

      <div className="py-16 bg-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-secondary mb-12">Meet Our Leadership</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {teamMembers.map(member => (
                    <TeamMemberCard key={member.name} {...member} />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;