import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.message) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // simulate API call
      setTimeout(() => {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 500);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="section" style={{ paddingTop: '8rem', minHeight: '80vh' }}>
      <div className="container">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Contact <span className="text-gradient">Us</span></h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
            Have questions about our smart parking system? Please fill out the form below and our team will get back to you shortly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginTop: '4rem' }}>
          
          <motion.div 
            className="card" 
            style={{ padding: '3rem' }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {isSubmitted ? (
              <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ display: 'inline-flex', width: '5rem', height: '5rem', borderRadius: '50%', backgroundColor: 'var(--success)', color: 'white', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                  <Send size={40} />
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Message Sent!</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Thank you for reaching out. We will respond within 24 hours.</p>
                <button 
                  className="btn btn-outline" 
                  style={{ marginTop: '2rem' }}
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="input-group">
                  <label htmlFor="name" className="input-label">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="input-field" 
                    value={formData.name} 
                    onChange={handleChange} 
                    style={{ borderColor: errors.name ? 'var(--danger)' : 'var(--border-color)' }}
                  />
                  {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{errors.name}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="email" className="input-label">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="input-field" 
                    value={formData.email} 
                    onChange={handleChange} 
                    style={{ borderColor: errors.email ? 'var(--danger)' : 'var(--border-color)' }}
                  />
                  {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="subject" className="input-label">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    className="input-field" 
                    value={formData.subject} 
                    onChange={handleChange} 
                    style={{ borderColor: errors.subject ? 'var(--danger)' : 'var(--border-color)' }}
                  />
                  {errors.subject && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{errors.subject}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="message" className="input-label">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    className="input-field" 
                    value={formData.message} 
                    onChange={handleChange} 
                    style={{ borderColor: errors.message ? 'var(--danger)' : 'var(--border-color)', resize: 'vertical' }}
                  ></textarea>
                  {errors.message && <span style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '0.25rem', display: 'block' }}>{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
                  Send Message <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                <MapPin size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Our Office</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>123 Innovation Drive,<br />Tech City, TC 10010</p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                <Phone size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Phone Number</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>+1 (555) 123-4567<br />Mon - Fri, 9am - 6pm</p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                <Mail size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Email Support</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>support@smartpark.com<br />24/7 Online Support</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
