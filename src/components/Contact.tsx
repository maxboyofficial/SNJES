import React, { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('Send Message');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('✓ Message Sent!');
      setTimeout(() => setStatus('Send Message'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="bg-cream py-16 lg:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 px-4 py-1.5 rounded-full mb-5 text-[#8B6914] text-[10px] lg:text-xs font-bold tracking-[1.5px] uppercase w-fit reveal">
            <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
            Get In Touch
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark leading-tight mb-4 reveal delay-100">
            Visit or <span className="text-gold">Contact</span> Us
          </h2>
          <p className="text-text-mid text-base lg:text-lg max-w-lg mx-auto lg:mx-0 mb-10 lg:mb-14 reveal delay-200">
            We'd love to hear from you. Come visit our campus or reach out through any of the following.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="flex flex-col gap-9">
            {[
              { icon: '📍', label: 'Address', val: 'Nagarjun 8, Bhimdhunga, Kathmandu, Nepal', delay: '' },
              { icon: '🕐', label: 'School Hours', val: 'Sunday – Friday | 9:45 AM – 4:00 PM', delay: 'delay-100' },
              { icon: '📘', label: 'Facebook Page', val: 'facebook.com/SNJES2050', link: 'https://www.facebook.com/SNJES2050', delay: 'delay-200' },
              { icon: '📋', label: 'Affiliation', val: 'Government of Nepal | NEB', delay: 'delay-300', isBold: true },
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-5 reveal ${item.delay}`}>
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center text-xl shrink-0 shadow-lg">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-text-mid uppercase tracking-wider mb-1">{item.label}</h4>
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noreferrer" className="text-base text-text-dark font-semibold hover:text-gold transition-colors">{item.val}</a>
                  ) : (
                    <p className={`text-base text-text-dark leading-relaxed ${item.isBold ? 'font-bold' : 'font-semibold'}`}>{item.val}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="mt-8 rounded-xl overflow-hidden border border-black/10 shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.6960292445324!2d85.23847447485066!3d27.72667007617153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb2237f86f8f43%3A0xfd6bd7db9bedfa93!2sShree%20Navin%20Jyoti%20English%20School!5e0!3m2!1sen!2snp!4v1779194558044!5m2!1sen!2snp"
                width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-12 border border-black/5 shadow-2xl reveal delay-100 flex flex-col justify-center">
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-text-dark mb-4">Quick Connection</h3>
            <p className="text-sm lg:text-base text-text-mid mb-8 lg:mb-10">Choose your preferred way to reach us instantly for admissions or general enquiries.</p>
            
            <div className="flex flex-col gap-3 lg:gap-4">
              <a 
                href="https://l.facebook.com/l.php?u=https%3A%2F%2Fapi.whatsapp.com%2Fsend%3Fphone%3D%252B9779849024768%26token%3DeyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3NzkyNzY3NTUsInBob25lIjoiKzk3Nzk4NDkwMjQ3NjgiLCJjb250ZXh0IjoiQWZnbzVEblFQYWNOT3dycmdWWlp1eXBvQ19QZkFTMUJfQ2xycFpJUnpwNDdQMGVDdVJRdE91TjdzdDZRZEh0N3libnFJUGpuSjdJTmdyRWR1U1lUcnh0TGxLeG1lWnFJbGVtazBVM0JlbV9Ic3EwREt0cWN3VGlYRjhQQ1NuMndDeFN3bFpud0ZpNTRKcXJBeXVEa0RNVG9LZyIsInNvdXJjZSI6IkZCB_BhZ2UiLCJhcHAiOiJmYWNlYm9vayIsImVudHJ5X3BvaW50IjoicGFnZV9jdGEifQ.1h12vmXzmWA9-S9iJ1RYEo2lCGRUfhDCuY3iGFmmIVFr-NmkZR8kGmRJOfTeuF5cKaGG5_hmrB0cYd-Xf0BVwg%26fbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExZGpyRkxXUVZFWkFIRGtvYXNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR52rdkfyVrW06Q0FZuiOra_qRT1rvupgyAIPpkdjyE21q1EOlWnX-dTvTPgDA_aem_q9hlXS5RbahRxa-9n8rh4A&h=AUC7N1y9zyNsLCSFPIKnkfdsJdvzaycn-ydk_XS4qbfB3do8JJl6oew-BO-RcE12yr0uvlvbhm9Z6LdBLe8A6oSVZNg2xzur1dS_ULQ2pbd4SAdFbXejrec296HAHw"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-3.5 lg:py-4 rounded-xl font-bold text-base lg:text-lg transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-[#25D366]/20"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="lg:w-6 lg:h-6"><path d="M12.031 2c-5.517 0-9.997 4.48-9.997 9.995 0 2.011.595 3.882 1.616 5.451l-1.65 6.054 6.18-1.621c1.512.823 3.238 1.298 5.074 1.298 5.517 0 9.997-4.48 9.997-9.995 0-5.515-4.48-9.995-9.997-9.995zm6.541 14.156c-.285.795-1.428 1.451-2.126 1.543-.699.091-1.391.248-4.526-1.042-3.136-1.29-5.111-4.417-5.267-4.622-.156-.205-1.265-1.684-1.265-3.21 0-1.526.799-2.277 1.083-2.583.284-.306.621-.383.828-.383.207 0 .414.001.595.009.189.008.441-.122.689.489.248.611.849 2.069.923 2.222.074.153.124.331.025.529-.099.199-.149.33-.298.503-.149.172-.311.383-.444.514-.148.147-.302.308-.13.606.173.298.766 1.261 1.644 2.04.1.089.186.134.281.182.261.134.415.11.569-.066.154-.176.66-.766.837-1.026.178-.261.355-.221.599-.131.243.089 1.547.73 1.812.862.265.131.442.197.507.309.065.111.065.643-.22 1.438z"/></svg>
                Chat on WhatsApp
              </a>
              
              <a 
                href="tel:01-5215213"
                className="flex items-center justify-center gap-3 bg-navy hover:bg-navy-mid text-white py-3.5 lg:py-4 rounded-xl font-bold text-base lg:text-lg transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-navy/20"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" className="lg:w-6 lg:h-6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.35 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.72 6.72l.88-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Call: 01-5215213
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-black/5 text-center">
          <p className="text-text-light text-sm">Our office is open Sunday – Friday, 9:45 AM to 4:00 PM.</p>
        </div>
      </div>
    </section>
  );
}
