import React, { useState, useEffect } from 'react';
import { Star, MessageSquareText, ShieldCheck, CheckCircle, Sparkles, Smile, Award } from 'lucide-react';
import { Review } from '../types';

interface ReviewsViewProps {
  user: any;
}

export default function ReviewsView({ user }: ReviewsViewProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [authorName, setAuthorName] = useState(user?.fullName || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorStatus, setErrorStatus] = useState('');

  const [scores, setScores] = useState({
    avg: 4.9,
    total: 35,
    starsCount: [0, 0, 1, 4, 30] // 1s, 2s, 3s, 4s, 5s
  });

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      const data = await response.json();
      setReviews(data);

      // Re-calculate aggregate mockup scores
      const totalReviews = data.length;
      if (totalReviews > 0) {
        const sum = data.reduce((accum: number, item: Review) => accum + item.rating, 0);
        const avg = Number((sum / totalReviews).toFixed(1));
        
        let counts = [0, 0, 0, 0, 0];
        data.forEach((r: Review) => {
          const rInt = Math.floor(r.rating);
          if (rInt >= 1 && rInt <= 5) {
            counts[rInt - 1]++;
          }
        });

        setScores({
          avg,
          total: totalReviews,
          starsCount: counts
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Update name if logged-in user changes
  useEffect(() => {
    if (user) {
      setAuthorName(user.fullName);
    }
  }, [user]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !comment) {
      setErrorStatus('Please enter your name and critique.');
      return;
    }

    setLoading(true);
    setErrorStatus('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: authorName,
          rating,
          comment
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        setComment('');
        fetchReviews();
        setTimeout(() => setSuccess(false), 5100);
      } else {
        setErrorStatus(result.error || 'Failed to submit review.');
      }
    } catch (err) {
      console.error(err);
      setErrorStatus('Server communication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Reviews Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880] flex items-center justify-center gap-1">
            <Award className="h-4 w-4" />
            Gastronomy Critics
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F1A13] sm:text-4xl">
            Sovereign Reviews & Testimonials
          </h2>
          <p className="text-stone-550 text-xs sm:text-sm">
            Read certified assessments left by our prestigious guests, critics, and tandoori lovers in Karachi.
          </p>
        </div>

        {/* Aggregates Dashboard Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-[#FAF7F2] rounded-2xl p-8 border border-[#e9e3d5]/60">
          
          {/* Average circle score */}
          <div className="text-center flex flex-col justify-center items-center space-y-2.5">
            <span className="font-serif text-5xl font-extrabold text-[#1F1A13]">{scores.avg}</span>
            <div className="flex text-amber-500 justify-center">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-5 w-5 fill-amber-500 text-amber-550" />
              ))}
            </div>
            <p className="text-xs text-stone-500 font-medium">Average score based on {scores.total} reviews</p>
          </div>

          {/* Progress graph bars */}
          <div className="space-y-2 md:col-span-2 flex flex-col justify-center">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = scores.starsCount[stars - 1] || 0;
              const percent = scores.total > 0 ? (count / scores.total) * 100 : 0;
              return (
                <div key={stars} className="flex items-center text-xs space-x-3.5">
                  <span className="font-bold text-[#4A4238] w-12 text-right">{stars} Stars:</span>
                  <div className="flex-1 bg-stone-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-[#C5A880] h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="font-mono text-stone-500 w-8">{count}</span>
                </div>
              );
            })}
          </div>

        </div>

        {/* List + Create review container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Existing commentary Scrollable */}
          <div className="lg:col-span-7 space-y-6 max-h-150 overflow-y-auto pr-2">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white border border-stone-150 p-5 rounded-2xl space-y-3 shadow-xs"
              >
                <div className="flex justify-between items-center bg-[#FAF7F2]/50 p-2 rounded-lg">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-full bg-[#1F1A13] text-[#C5A880] flex items-center justify-center text-xs font-bold font-serif">
                      {rev.customerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1F1A13]">{rev.customerName}</p>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[#C5A885]">Verified Diner</span>
                    </div>
                  </div>
                  
                  {/* stars */}
                  <div className="flex text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-550" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed font-sans italic pl-2 border-l-2 border-[#C5A880]">
                  "{rev.comment}"
                </p>

                <p className="text-[10px] text-gray-400 font-mono text-right border-t border-[#FAF7F2] pt-2">
                  {new Date(rev.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive creation card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FCFAF6] border border-[#e9e3d5]/60 p-6 rounded-2xl shadow-md space-y-5 sticky top-24">
              
              <div className="border-b border-[#e9e3d5]/40 pb-3">
                <h4 className="font-serif text-base font-bold text-[#1F1A13] flex items-center gap-1.5">
                  <Smile className="h-4.5 w-4.5 text-[#C5A880]" />
                  Express Your Delight
                </h4>
                <p className="text-[11px] text-stone-500 mt-1">
                  How was your dining experience? Help our kitchen keep standards pristine.
                </p>
              </div>

              {success ? (
                <div className="p-4 rounded-xl bg-emerald-50 text-center text-xs space-y-3 border border-emerald-100 text-emerald-850 py-8">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto" />
                  <div>
                    <p className="font-extrabold text-stone-850">Gourmet Review Submitted!</p>
                    <p className="text-[11px] text-emerald-700 mt-0.5">Thank you. Your assessment is dynamic and live.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Faisal Qazi"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full bg-white border border-[#e9e3d5] rounded-xl p-2.5 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Rating Scale</label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="focus:outline-none"
                        >
                          <Star 
                            className={`h-7 w-7 transition ${
                              star <= rating 
                                ? 'fill-amber-500 text-amber-500 scale-105' 
                                : 'text-stone-300 hover:text-[#C5A880]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-stone-500">Critique & Remarks</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Discuss the food flavor, heat levels, hygiene and hospitality..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-white border border-[#e9e3d5] rounded-xl p-2.5 text-xs text-stone-850 outline-none focus:border-[#C5A880] resize-none"
                    />
                  </div>

                  {errorStatus && (
                    <p className="text-xs text-red-500 font-semibold">{errorStatus}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-[#1F1A13] border border-[#C5A880]/30 py-3 text-xs font-bold tracking-widest uppercase text-[#C5A880] hover:bg-[#332A1F] transition"
                  >
                    {loading ? 'Submitting critique...' : 'Publish Critique'}
                  </button>

                </form>
              )}

              <div className="rounded-xl border border-stone-200 bg-white p-3.5 text-[10px] text-gray-500 space-y-1">
                <p className="flex items-center gap-1 font-bold text-[#1F1A13]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5A880]" />
                  Anti AI-Slop Filter Active
                </p>
                <p>We filter reviews to protect authentic local human restaurant guides.</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
