import { useState } from 'react';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export default function DripteinPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !phone) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([
          {
            product: 'driptein',
            email,
            name,
            phone,
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) throw error;

      setSubmitted(true);
      toast.success('You\'re on the waitlist! We\'ll notify you when Driptein launches.');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F6F6F6]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between bg-[#0B0B0C]/90 backdrop-blur-md">
        <a href="/" className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Sora, sans-serif' }}>
          Beefit
        </a>
        <a href="/" className="flex items-center gap-2 text-[#B9B9B9] hover:text-[#F6F6F6] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8 lg:px-[8vw]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product Images */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                {/* Logo */}
                <img 
                  src="/images/driptein_logo.png" 
                  alt="Driptein Logo" 
                  className="w-48 mb-8 mx-auto lg:mx-0"
                />
                {/* Main Product */}
                <img 
                  src="/images/driptein_product.png" 
                  alt="Driptein Original" 
                  className="w-full max-w-md mx-auto lg:mx-0 drop-shadow-2xl"
                />
                {/* Flavor Pills */}
                <div className="flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
                  {['Original', 'Chocolate', 'Vanilla'].map((flavor) => (
                    <span 
                      key={flavor}
                      className="px-4 py-2 bg-[#FFD700]/10 text-[#FFD700] rounded-full text-sm font-medium border border-[#FFD700]/20"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <span className="inline-block px-4 py-2 bg-[#FFD700]/10 text-[#FFD700] rounded-full text-sm font-medium mb-6">
                Coming Fall 2025
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                Whey Drip<br />Protein
              </h1>
              <p className="text-lg text-[#B9B9B9] mb-6">
                Revolutionary ready-to-drink whey protein with a smooth, drip-free formula. 
                30g of pure protein in every bottle.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD700]/10 text-[#FFD700] rounded-full text-sm font-medium border border-[#FFD700]/20">
                Coming Soon
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-16 px-8 lg:px-[8vw] bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12" style={{ fontFamily: 'Sora, sans-serif' }}>
            Available Flavors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Original', image: '/images/driptein_product.png', desc: 'Pure & Clean' },
              { name: 'Chocolate', image: '/images/driptein_chocolate.png', desc: 'Rich & Smooth' },
              { name: 'Vanilla', image: '/images/driptein_vanilla.png', desc: 'Sweet & Creamy' },
            ].map((flavor) => (
              <div key={flavor.name} className="text-center">
                <img 
                  src={flavor.image} 
                  alt={flavor.name} 
                  className="w-full max-w-xs mx-auto mb-4 drop-shadow-xl"
                />
                <h3 className="text-xl font-semibold text-[#F6F6F6] mb-1">{flavor.name}</h3>
                <p className="text-[#B9B9B9] text-sm">{flavor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-8 lg:px-[8vw] border-y border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '30g', label: 'Protein per bottle' },
              { value: 'RTD', label: 'Ready-to-drink' },
              { value: '0g', label: 'No clumping' },
              { value: '3', label: 'Great flavors' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white/5 rounded-xl">
                <div className="text-3xl font-bold text-[#FFD700] mb-2">{stat.value}</div>
                <div className="text-sm text-[#B9B9B9]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Form */}
      <section className="py-24 px-8 lg:px-[8vw]">
        <div className="max-w-xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 lg:p-12">
            {submitted ? (
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FFD700]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-[#FFD700]" />
                </div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                  You're on the list!
                </h2>
                <p className="text-[#B9B9B9]">
                  We'll notify you as soon as Driptein is available. Get ready for the smoothest protein experience!
                </p>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-[#FFD700] text-[#0B0B0C] font-semibold rounded-lg hover:bg-[#FFD700]/90 transition-colors"
                >
                  Back to Home
                </a>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2 text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
                  Join the Waitlist
                </h2>
                <p className="text-[#B9B9B9] text-center mb-8">
                  Be the first to experience Driptein. Limited first batch available.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#FFD700] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#FFD700] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#FFD700] transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#FFD700] text-[#0B0B0C] font-semibold rounded-lg hover:bg-[#FFD700]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      'Join Waitlist'
                    )}
                  </button>
                </form>

                <p className="text-xs text-[#B9B9B9] text-center mt-6">
                  By joining, you agree to receive updates about Driptein. Unsubscribe anytime.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 lg:px-[8vw] border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center text-[#B9B9B9] text-sm">
          © 2025 Beefit. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
