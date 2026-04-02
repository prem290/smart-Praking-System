import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Map, Clock, CreditCard, BatteryCharging } from 'lucide-react';

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const services = [
    { title: 'Spot Reservation', desc: 'Pre-book your parking space hours or days in advance to guarantee a spot upon arrival.', icon: <Clock size={32} color="var(--accent-primary)" /> },
    { title: 'Real-time Navigation', desc: 'Get turn-by-turn directions not just to the building, but directly to your open parking spot.', icon: <Map size={32} color="var(--success)" /> },
    { title: 'Contactless Payments', desc: 'Pay securely through the app without dealing with tickets or payment machines.', icon: <CreditCard size={32} color="var(--warning)" /> },
    { title: 'EV Charging Locator', desc: 'Find and reserve parking spots equipped with electric vehicle charging stations.', icon: <BatteryCharging size={32} color="var(--success)" /> },
    { title: 'Security Monitoring', desc: 'Park with peace of mind in our partner garages with 24/7 surveillance and security.', icon: <ShieldCheck size={32} color="var(--accent-primary)" /> },
    { title: 'Express Entry', desc: 'Drive straight in with license plate recognition or NFC scanning at partnered locations.', icon: <Zap size={32} color="var(--warning)" /> },
  ];

  return (
    <div className="section" style={{ paddingTop: '8rem', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Our <span className="text-gradient">Services</span></h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Comprehensive parking solutions designed for modern drivers and smart cities.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" 
          style={{ marginTop: '4rem' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="card"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '1rem', backgroundColor: 'var(--bg-secondary)', marginBottom: '1.5rem' }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Banner Section */}
        <motion.div 
          style={{ marginTop: '5rem', padding: '3rem', borderRadius: '1.5rem', background: 'linear-gradient(135deg, var(--accent-primary), #818cf8)', color: 'white', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Upgrade Your Parking Experience?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem', opacity: 0.9 }}>
            Join thousands of users who have already switched to SmartPark.
          </p>
          <button className="btn" style={{ backgroundColor: 'white', color: 'var(--accent-primary)', fontSize: '1.1rem', padding: '0.75rem 2rem' }}>
            Get Started Now
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
