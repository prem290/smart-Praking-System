import { motion } from 'framer-motion';
import { Target, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="section" style={{ paddingTop: '8rem', minHeight: '80vh' }}>
      <div className="container">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>About <span className="text-gradient">Us</span></h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Transforming urban mobility by making parking smarter, easier, and more accessible for everyone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginTop: '4rem', alignItems: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Our Mission</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '1.1rem' }}>
              At SmartPark, we believe that finding a parking spot shouldn't be the hardest part of your journey. Our mission is to reduce traffic congestion and emissions by streamlining the parking process through innovative technology.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              We partner with cities, private operators, and businesses to aggregate parking data into a single, user-friendly platform that empowers drivers to navigate urban environments seamlessly.
            </p>
          </motion.div>
          
          <motion.div 
            style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Urban parking structure" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: '5rem' }}>
          {[
            { icon: <Target size={32} color="var(--accent-primary)" />, title: 'Vision', text: 'To create a world where urban mobility is stress-free and environmentally sustainable.' },
            { icon: <Users size={32} color="var(--success)" />, title: 'Community', text: 'Building a network of drivers and operators working together to optimize city space.' },
            { icon: <Award size={32} color="var(--warning)" />, title: 'Excellence', text: 'Committed to providing the most accurate data and the clearest user experience.' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              className="card text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '4rem', height: '4rem', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', marginBottom: '1rem' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
