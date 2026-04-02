import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Map, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="container">
          <div className="flex items-center justify-between" style={{ gap: '2rem' }}>
            <motion.div 
              style={{ flex: 1 }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                Smart Parking<br />for a <span className="text-gradient">Smarter City</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px' }}>
                Find, reserve, and manage your parking spaces with ease. Real-time availability, secure payments, and a seamless experience.
              </p>
              <div className="flex gap-4">
                <Link to="/dashboard" className="btn btn-primary">Find a Spot</Link>
                <Link to="/about" className="btn btn-outline">Learn More</Link>
              </div>
              
              <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck color="var(--success)" size={24} />
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>100% Secure</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap color="var(--warning)" size={24} />
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Instant Booking</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Map color="var(--accent-primary)" size={24} />
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>50+ Locations</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
                <div className="glass" style={{ borderRadius: '2rem', padding: '1rem', position: 'relative', zIndex: 10 }}>
                  <img src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Smart Parking App UI" style={{ borderRadius: '1.5rem', width: '100%', objectFit: 'cover', height: 'auto', boxShadow: 'var(--shadow-md)' }} />
                </div>
                {/* Floating Elements */}
                <motion.div 
                  className="glass"
                  style={{ position: 'absolute', top: '10%', right: '-5%', padding: '1rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 20, boxShadow: 'var(--shadow-lg)' }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                >
                  <div style={{ backgroundColor: 'var(--success)', width: '3rem', height: '3rem', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>Saved Time</h4>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)' }}>15 mins</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Outline */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Why Choose <span className="text-gradient">SmartPark</span>?</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>We combine cutting-edge technology with user-centric design to remove the hassle from urban parking.</p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ marginTop: '3rem' }}
          >
            {[
              { icon: <Map size={40} color="var(--accent-primary)" />, title: 'Real-Time Availability', desc: 'See parking spot availability in real-time. No more driving in circles looking for a space.' },
              { icon: <ShieldCheck size={40} color="var(--success)" />, title: 'Secure Reservations', desc: 'Book your spot in advance. Guaranteed parking when you arrive, with secure contactless payments.' },
              { icon: <Zap size={40} color="var(--warning)" />, title: 'EV Charging Ready', desc: 'Filter for spots with EV charging stations and monitor charging status directly from the app.' },
            ].map((feature, i) => (
              <motion.div key={i} className="card text-center" variants={itemVariants}>
                <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '5rem', height: '5rem', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', marginBottom: '1.5rem' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
