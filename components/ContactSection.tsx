import React, { useState } from 'react';
import { Send, Mail, MessageSquare, User, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // --- EMAILJS CONFIGURATION ---
    // 1. Go to https://dashboard.emailjs.com/
    // 2. Create a "Service" (e.g., Gmail) -> Get SERVICE_ID
    // 3. Create a "Email Template" -> Get TEMPLATE_ID
    //    (In your template, use variables: {{from_name}}, {{from_email}}, {{message}})
    // 4. Go to "Account" -> Get PUBLIC_KEY
    const SERVICE_ID = "YOUR_SERVICE_ID"; 
    const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
    const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

    if (SERVICE_ID === "YOUR_SERVICE_ID") {
        alert("Action Required: Please configure your EmailJS Service ID, Template ID, and Public Key in components/ContactSection.tsx to enable email sending.");
        setIsSubmitting(false);
        return;
    }

    try {
        const templateParams = {
            to_name: "Hazem Jday",
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            reply_to: formData.email,
        };

        await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 5000);

    } catch (error) {
        console.error("EmailJS Error:", error);
        
        // Fallback to mailto if EmailJS fails
        const subject = encodeURIComponent(`StartupFit Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\n` +
          `Email: ${formData.email}\n\n` +
          `Message:\n${formData.message}`
        );
        
        if (confirm("EmailJS failed to send (check console). Would you like to open your default email client instead?")) {
             window.location.href = `mailto:hazemjday7@gmail.com?subject=${subject}&body=${body}`;
        }
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-gray-50 py-16 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
           <h2 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-4">
             Contact The Team
           </h2>
           <p className="text-gray-600 text-lg">
             Have questions about the analysis or want to collaborate? Send us a message directly.
           </p>
        </div>

        <div className="bg-white rounded-md shadow-card p-6 md:p-10">
            {submitted ? (
                <div className="text-center py-12 animate-fade-in">
                    <div className="bg-green-100 text-green-600 p-4 rounded-full inline-block mb-4">
                        <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-2xl font-bold text-decathlon-blue uppercase mb-2">Message Sent Successfully!</h3>
                    <p className="text-gray-600 mb-6">Thank you for reaching out. We will get back to you shortly.</p>
                    <button 
                        onClick={() => setSubmitted(false)}
                        className="text-decathlon-blue font-bold underline hover:text-decathlon-dark"
                    >
                        Send another message
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase flex items-center">
                                <User className="w-4 h-4 mr-2 text-decathlon-blue" /> Name
                            </label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required 
                                className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" 
                                placeholder="Your Name" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase flex items-center">
                                <Mail className="w-4 h-4 mr-2 text-decathlon-blue" /> Email
                            </label>
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required 
                                className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" 
                                placeholder="your@email.com" 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase flex items-center">
                            <MessageSquare className="w-4 h-4 mr-2 text-decathlon-blue" /> Message
                        </label>
                        <textarea 
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required 
                            rows={4} 
                            className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all resize-none bg-gray-50 focus:bg-white" 
                            placeholder="How can we help you?"
                        ></textarea>
                    </div>
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className={`w-full bg-decathlon-blue text-white font-bold uppercase py-4 rounded-sm hover:bg-decathlon-dark transition-colors shadow-md flex items-center justify-center group ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {isSubmitting ? (
                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                             <Send className="w-5 h-5 mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> 
                        )}
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                </form>
            )}
        </div>
      </div>
    </section>
  );
};