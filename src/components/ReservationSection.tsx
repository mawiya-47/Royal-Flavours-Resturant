import React, { useState } from 'react';
import { Calendar, Clock, Users, FileText, CheckCircle, Landmark, Sparkles, AlertCircle } from 'lucide-react';

export default function ReservationSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [bookedDetails, setBookedDetails] = useState<any>(null);

  const timeSlots = [
    '12:30', '13:00', '13:30', '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !date || !time) {
      setErrorText('Please load all basic booking parameters.');
      return;
    }

    setLoading(true);
    setErrorText('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName,
          email,
          phone,
          date,
          time,
          guests,
          notes
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setBookedDetails(result.reservation);
        // Clear Form
        setFullName('');
        setEmail('');
        setPhone('');
        setDate('');
        setNotes('');
      } else {
        setErrorText(result.error || 'Reservation catalog is currently busy.');
      }
    } catch (err) {
      console.error(err);
      setErrorText('Communication fail with booking system.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-transparent py-16 relative overflow-hidden">
      
      {/* Aesthetic backdrops */}
      <div className="absolute top-1/4 right-0 -mr-24 h-96 w-96 rounded-full bg-brand/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -ml-24 h-96 w-96 rounded-full bg-brand/15 blur-[120px] animate-pulse" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Reservation Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase font-extrabold tracking-[0.2em] text-brand flex items-center justify-center gap-1.5">
            <Landmark className="h-4 w-4" />
            Venerable Table Booking
          </span>
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#2a2a2a] sm:text-4xl">
            Reserve A Royal Table
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm font-light">
            Configure premium banquet plans, intimate date dinners, or business lounge tables. Our hosts will finalize placements meticulously.
          </p>
        </div>

        {success ? (
          /* Confirmation Message Panel */
          <div className="max-w-xl mx-auto glass-card p-8 rounded-2xl shadow-xl text-center space-y-6">
            <div className="h-16 w-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-[#2a2a2a]">Royal Table Secured</h3>
              <p className="text-xs text-stone-500 font-light">
                Your reservation has been received and registered under our queue, awaiting final host approval.
              </p>
            </div>

            {bookedDetails && (
              <div className="p-4 rounded-xl bg-white/40 border border-brand/20 text-left space-y-3 max-w-md mx-auto text-xs">
                <div className="flex justify-between border-b border-black/5 pb-1.5 font-mono">
                  <span className="text-stone-400">Booking Key:</span>
                  <span className="font-bold text-[#2a2a2a] uppercase">{bookedDetails.id}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-stone-400">Date:</p>
                    <p className="font-bold text-[#2a2a2a]">{bookedDetails.date}</p>
                  </div>
                  <div>
                    <p className="text-stone-400">Time:</p>
                    <p className="font-bold text-[#2a2a2a]">{bookedDetails.time}</p>
                  </div>
                  <div>
                    <p className="text-stone-400">No of Guests:</p>
                    <p className="font-bold text-[#2a2a2a]">{bookedDetails.guests} Guests</p>
                  </div>
                  <div>
                    <p className="text-stone-400">Status:</p>
                    <p className="text-amber-600 font-extrabold">{bookedDetails.status}</p>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setSuccess(false)}
              className="rounded-lg bg-[#2a2a2a] border border-white/10 px-8 py-3 text-xs font-bold text-brand uppercase tracking-widest transition"
            >
              Book Another Table
            </button>
          </div>
        ) : (
          /* Main reservation Form Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/40 backdrop-blur-md border border-white/45 rounded-3xl overflow-hidden shadow-2xl">
            
            {/* Form Left Info block */}
            <div className="lg:col-span-5 bg-[#2a2a2a]/95 p-8 text-white flex flex-col justify-between relative border-r border-brand/20">
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-brand" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand">The Royal Guarantee</span>
                </div>

                <h3 className="font-serif text-2xl font-bold tracking-tight">Luxury Seating Arrangements</h3>
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  We secure dedicated lounges, window skyline view seating, and comfortable candle-lit table centers at request. Standard reservations hold tables for 15 minutes past the scheduled arrival.
                </p>

                <div className="space-y-4 pt-4 text-xs text-stone-300 font-light">
                  <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-brand" /> VIP Lounge & Private Dens available</div>
                  <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-brand" /> Complimentary welcome juices</div>
                  <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-brand" /> Saffron-infused table mints</div>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-800 text-[10px] text-stone-400 space-y-1">
                <p className="font-bold text-brand uppercase tracking-wider">Need Custom Assistance?</p>
                <p>Call or WhatsApp: +92 3370338321</p>
              </div>
            </div>

            {/* Input fields panel */}
            <form onSubmit={handleBookingSubmit} className="lg:col-span-7 p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maria Fatima"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white/40 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="maria.fatima@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/40 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 03462450941"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/40 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Select Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white/40 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand focus:ring-0"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Number of Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-white/50 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="8">8 Guests</option>
                    <option value="10">10+ Guests (Group)</option>
                    <option value="20">20+ Guests (Banquet)</option>
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Select Time Slot</label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
                          time === slot
                            ? 'bg-[#2a2a2a] border-brand text-brand'
                            : 'bg-white/40 border-stone-200 text-[#2a2a2a] hover:bg-white/70'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Special Notes / Dietary Requirements</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Gluten allergies, window table, kids booster chair..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white/40 border border-stone-200 rounded-xl p-3 text-xs text-[#2a2a2a] outline-none focus:border-brand resize-none"
                  />
                </div>

              </div>

              {errorText && (
                <p className="text-xs text-red-500 font-semibold">{errorText}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#2a2a2a] border border-white/10 py-3.5 text-xs font-bold tracking-widest uppercase text-brand hover:bg-brand hover:text-white transition-all shadow-md"
              >
                {loading ? 'Submitting Reservation...' : 'Secure My Table'}
              </button>

            </form>

          </div>
        )}

      </div>
    </section>
  );
}
