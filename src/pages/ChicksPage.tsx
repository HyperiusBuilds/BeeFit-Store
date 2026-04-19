import { useState } from 'react';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export default function ChicksPage() {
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
            product: 'chicks',
            email,
            name,
            phone,
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) throw error;

      setSubmitted(true);
      toast.success('You\'re on the waitlist! We\'ll notify you when Chicks launches.');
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
                  src="/images/chicks_logo.png" 
                  alt="Chicks Logo" 
                  className="w-48 mb-8 mx-auto lg:mx-0"
                />
                {/* Main Product */}
                <img 
                  src="/images/chicks_bbq.png" 
                  alt="Chicks BBQ Flavor" 
                  className="w-full max-w-md mx-auto lg:mx-0 drop-shadow-2xl"
                />
                {/* Flavor Pills */}
                <div className="flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
                  {['BBQ', 'Sea Salt', 'Sour Cream & Onion'].map((flavor) => (
                    <span 
                      key={flavor}
                      className="px-4 py-2 bg-[#D7FF3B]/10 text-[#D7FF3B] rounded-full text-sm font-medium border border-[#D7FF3B]/20"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <span className="inline-block px-4 py-2 bg-[#D7FF3B]/10 text-[#D7FF3B] rounded-full text-sm font-medium mb-6">
                Coming Summer 2025
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                High-Protein<br />Chicken Chips
              </h1>
              <p className="text-lg text-[#B9B9B9] mb-6">
                Crispy, savory chicken chips packed with 20g of protein per serving. 
                The perfect guilt-free snack for fitness enthusiasts.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D7FF3B]/10 text-[#D7FF3B] rounded-full text-sm font-medium border border-[#D7FF3B]/20">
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
              { name: 'BBQ', image: '/images/chicks_bbq.png', desc: 'Smoky & Bold' },
              { name: 'Sea Salt', image: '/images/chicks_seasalt.png', desc: 'Classic & Clean' },
              { name: 'Sour Cream & Onion', image: '/images/chicks_sourcream.png', desc: 'Rich & Tangy' },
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
              { value: '20g', label: 'Protein per serving' },
              { value: 'Low', label: 'Carb content' },
              { value: '100%', label: 'Gluten-free' },
              { value: '3', label: 'Delicious flavors' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white/5 rounded-xl">
                <div className="text-3xl font-bold text-[#D7FF3B] mb-2">{stat.value}</div>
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
                <div className="w-16 h-16 bg-[#D7FF3B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-[#D7FF3B]" />
                </div>
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                  You're on the list!
                </h2>
                <p className="text-[#B9B9B9]">
                  We'll notify you as soon as Chicks is available. Get ready for the ultimate protein snack!
                </p>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-[#D7FF3B] text-[#0B0B0C] font-semibold rounded-lg hover:bg-[#D7FF3B]/90 transition-colors"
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
                  Be the first to know when Chicks launches. Limited spots available.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#D7FF3B] transition-colors"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#D7FF3B] transition-colors"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F6F6F6] placeholder:text-[#B9B9B9]/50 focus:outline-none focus:border-[#D7FF3B] transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D7FF3B] text-[#0B0B0C] font-semibold rounded-lg hover:bg-[#D7FF3B]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                  By joining, you agree to receive updates about Chicks. Unsubscribe anytime.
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
