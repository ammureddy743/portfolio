import React, { useState } from 'react';
import { ArrowRight, Award, Check, Code2, Mail, MapPin, Phone, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSfx } from '../utils/sound';
import { useInView } from '../hooks/useInView';

interface ContactProps {
  onNotify: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const Contact: React.FC<ContactProps> = ({ onNotify }) => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.14 });

  const handleCopy = async (value: string, kind: 'email' | 'phone') => {
    await navigator.clipboard.writeText(value);
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 1800);
    playSfx('success');
    onNotify(`${kind === 'email' ? 'Email' : 'Phone number'} copied to clipboard.`, 'info');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onNotify('Please fill out all required fields.', 'error');
      return;
    }
    const messages = JSON.parse(localStorage.getItem('lk_contact_submissions') || '[]');
    messages.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('lk_contact_submissions', JSON.stringify(messages));
    playSfx('success');
    confetti({ particleCount: 80, spread: 65, origin: { y: 0.7 } });
    onNotify(`Thank you, ${formData.name}! Your message has been saved.`, 'success');
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-screen px-6 sm:px-10 lg:px-16 py-20">
      <div className="contact-screen-inner">
        <div className={`contact-copy reveal ${inView ? 'is-visible' : ''}`}>
          <span className="contact-eyebrow">Get In Touch</span>
          <h2>Let’s Work<br/>Together</h2>
          <p>Have a project in mind? Let’s create something amazing together.</p>

          <div className="contact-details">
            <div className="contact-detail-row">
              <span className="contact-detail-icon"><Mail size={15}/></span>
              <a href="mailto:gurralaammureddy@gmail.com">gurralaammureddy@gmail.com</a>
              <button type="button" onClick={() => handleCopy('gurralaammureddy@gmail.com', 'email')} aria-label="Copy email">{copied === 'email' ? <Check size={13}/> : null}</button>
            </div>
            <div className="contact-detail-row">
              <span className="contact-detail-icon"><Phone size={15}/></span>
              <a href="tel:+918919008619">+91 8919008619</a>
              <button type="button" onClick={() => handleCopy('+918919008619', 'phone')} aria-label="Copy phone">{copied === 'phone' ? <Check size={13}/> : null}</button>
            </div>
            <div className="contact-detail-row">
              <span className="contact-detail-icon"><MapPin size={15}/></span>
              <span>Hyderabad, India</span>
            </div>
          </div>

          <div className="contact-socials" aria-label="Social profiles">
            <a href="https://github.com/ammureddy743" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg></a>
            <a href="https://linkedin.com/in/lakshmi-chandrakala-gurrala-710909255" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0 1.54-1.53c0-.85-.69-1.54-1.54-1.54a1.54 1.54 0 0 0-1.53 1.54c0 .84.69 1.53 1.53 1.53m1.4 9.74v-8.37H5.06v8.37z"/></svg></a>
            <a href="https://leetcode.com/u/X2UeLl2I3Y/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><Code2 size={17}/></a>
            <a href="https://hackerrank.com/profile/gurralaammureddy" target="_blank" rel="noopener noreferrer" aria-label="HackerRank"><Award size={17}/></a>
          </div>
        </div>

        <form className={`contact-message-form reveal ${inView ? 'is-visible' : ''}`} style={{ '--stagger': 1 } as React.CSSProperties} onSubmit={handleSubmit}>
          <Send className="contact-paper-plane" size={33}/>
          <label className="sr-only" htmlFor="contact-name">Your Name</label>
          <input id="contact-name" required placeholder="Your Name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })}/>
          <label className="sr-only" htmlFor="contact-email">Your Email</label>
          <input id="contact-email" required type="email" placeholder="Your Email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })}/>
          <label className="sr-only" htmlFor="contact-message">Your Message</label>
          <textarea id="contact-message" required placeholder="Your Message" value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })}/>
          <button className="btn-orange contact-send" type="submit">Send Message <ArrowRight size={15}/></button>
          {submitted && (
            <div className="contact-success-banner" role="status">
              <Check size={15}/> Message received! Thank you for reaching out.
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
