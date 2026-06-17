import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Sparkles, Send, Globe, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorText('');

    setTimeout(() => {
      setSuccess(true);
      setFullName('');
      setEmail('');
      setMessage('');
      setLoading(false);
      setTimeout(() => setSuccess(false), 5100);
    }, 1200);
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
        
        {/* Contact Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880] flex items-center justify-center gap-1">
            <Globe className="h-4 w-4" />
            Contact & Location Channels
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F1A13] sm:text-4xl">
            Liaison With The Palace
          </h2>
          <p className="text-stone-550 text-xs sm:text-sm">
            Contact local management for custom wedding venue rentals, private catering menus, or direct feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Quick Channels & Info details Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-[#e9e3d5]/60 shadow-xs space-y-5">
              
              <div className="border-b border-[#e9e3d5]/40 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Direct Coordinates</h3>
                <p className="text-[11px] text-stone-500 mt-1">Our customer service line runs daily from morning to midnight.</p>
              </div>

              <div className="space-y-4 text-xs font-sans text-stone-600">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-[#C5A880] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#1F1A13]">Royal Flavors Palace</p>
                    <p>Sector 11-A, near Power House, North Karachi, Karachi, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-[#C5A880] shrink-0" />
                  <div>
                    <p className="font-bold text-[#1F1A13]">Phone Hotlines</p>
                    <a href="tel:03462450941" className="hover:underline">03462450941</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-[#C5A880] shrink-0" />
                  <div>
                    <p className="font-bold text-[#1F1A13]">General Inquiries</p>
                    <a href="mailto:arshmanhussain24@gmail.com" className="hover:underline">arshmanhussain24@gmail.com</a>
                  </div>
                </div>
              </div>

            </div>

            {/* Designer / Developer Signature Block */}
            <div className="bg-[#1F1A13] text-stone-300 p-6 rounded-2xl border border-[#C5A880]/30 shadow-md space-y-4 relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-amber-500/5 blur-xl" />
              
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-[#C5A880]" />
                <span className="text-[10px] uppercase font-bold text-[#C5A880] tracking-widest">Gourmet Developer</span>
              </div>

              <p className="text-xs leading-relaxed">
                "We construct premium digital interfaces with the same precision, hygiene, and care our head chefs utilize on woodfired coal grills."
              </p>

              <div className="flex justify-between items-center border-t border-stone-850 pt-3 text-[11px]">
                <div>
                  <p className="font-bold text-white">Arshman Aijaz</p>
                  <p className="text-stone-450 text-[10px]">Senior Fullstack Engineer</p>
                </div>
                <a 
                  href="mailto:arshmanhussain24@gmail.com"
                  className="bg-stone-900 border border-stone-800 hover:bg-[#C5A880] hover:text-[#1F1A13] px-3 py-1.5 rounded text-[10px] font-bold uppercase transition"
                >
                  Contact Dev
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Request Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-stone-150 p-8 rounded-2xl shadow-md space-y-6">
              
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13] flex items-center gap-1.5">
                  <MessageSquare className="h-4.5 w-4.5 text-[#C5A880]" />
                  Send A Message
                </h3>
                <p className="text-xs text-stone-500 mt-1">Our guest relations officer will email you back within 24 hours.</p>
              </div>

              {success ? (
                <div className="p-8 bg-emerald-50 rounded-xl border border-emerald-150 text-center space-y-3 py-12">
                  <CheckCircle className="h-10 w-10 text-emerald-605 mx-auto" />
                  <div>
                    <p className="font-bold text-stone-850 text-sm">Message Received Successfully</p>
                    <p className="text-xs text-emerald-700 mt-0.5">Thank you! Your inquiries values are dispatched.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-550">Full Name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Asma Mughal"
                        className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-xl p-3 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-550">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. asma@gmail.com"
                        className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-xl p-3 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-550">Select Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-xl p-3 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                    >
                      <option value="General Inquiry">General Inquiry / Feedbacks</option>
                      <option value="Event Planning">Wedding Event / Banquet Booking</option>
                      <option value="Private Tasting">Host Selection / Sommelier Chef Booking</option>
                      <option value="Supplier Channels">Vendor / Spice Supply Coordination</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-550">Detailed Message</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Discuss parameters or guidelines precisely..."
                      className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-xl p-3 text-xs text-stone-850 outline-none focus:border-[#C5A880] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 rounded-full bg-[#1F1A13] border border-[#C5A880]/30 py-3 text-xs font-bold tracking-widest uppercase text-[#C5A880] hover:bg-[#332A1F] transition"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{loading ? 'Sending message...' : 'Send Message'}</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
