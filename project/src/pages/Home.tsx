import {
  ChevronRight,
  Bot,
  Calendar,
  Globe,
  BarChart3,
  Bell,
  Users,
  Shield,
  Star,
  ArrowRight,
  Play,
  CheckCircle,
  TrendingUp,
  Clock,
  Dumbbell,
  Scissors,
  Car,
  Stethoscope,
  Briefcase,
  Wrench,
  Quote,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const features = [
  {
    icon: Globe,
    title: 'Professional Website',
    desc: 'Custom-designed, mobile-first website with domain and hosting included. Looks premium from day one.',
  },
  {
    icon: Bot,
    title: 'AI Receptionist',
    desc: 'Your 24/7 AI assistant answers questions, qualifies leads, and books appointments automatically.',
  },
  {
    icon: Calendar,
    title: 'Smart Booking System',
    desc: 'Online appointment scheduling with real-time availability. Syncs with Google Calendar instantly.',
  },
  {
    icon: Bell,
    title: 'Automated Reminders',
    desc: 'Reduce no-shows by 70% with smart SMS and email reminders sent at the perfect moment.',
  },
  {
    icon: Users,
    title: 'Customer Portal',
    desc: 'Clients can view appointments, history, and manage bookings from their own dashboard.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    desc: 'See revenue, bookings, lead sources, and conversion rates in one beautiful dashboard.',
  },
  {
    icon: TrendingUp,
    title: 'Lead Capture',
    desc: 'Convert website visitors into paying customers with intelligent forms and follow-up sequences.',
  },
  {
    icon: Shield,
    title: 'Ongoing Support',
    desc: 'Dedicated support team for updates, changes, and technical questions. We\'ve got you covered.',
  },
];

const industries = [
  { icon: Dumbbell, label: 'Gyms & Fitness' },
  { icon: Stethoscope, label: 'Dental Clinics' },
  { icon: Scissors, label: 'Hair Salons' },
  { icon: Car, label: 'Car Rentals' },
  { icon: Briefcase, label: 'Consultants' },
  { icon: Wrench, label: 'Local Services' },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Owner, FitZone Gym',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'Our no-show rate dropped 65% in the first month. The AI receptionist handles everything while I focus on training my clients. Best investment I\'ve ever made.',
    rating: 5,
  },
  {
    name: 'Dr. James Carter',
    role: 'Principal Dentist, Carter Dental',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'The booking system transformed our practice. New patients can schedule 24/7, and the automated reminders have basically eliminated missed appointments.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Owner, Luxe Hair Studio',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'I went from spending 2 hours a day on admin to almost none. Revenue is up 40% because I\'m fully booked now. The website looks absolutely stunning too.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'CEO, DriveEasy Rentals',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'Our fleet utilization jumped from 60% to 89%. The AI qualification feature ensures we only deal with serious renters. Exceptional ROI.',
    rating: 5,
  },
];

const faqs = [
  {
    q: 'How long does setup take?',
    a: 'Most clients are fully live within 5-7 business days. We handle everything — website design, domain setup, AI configuration, and integrations. You just review and approve.',
  },
  {
    q: 'Is there really no setup fee?',
    a: 'Correct. No setup fee, no hidden charges, no contracts. Just one transparent monthly payment that covers everything — website, hosting, domain, AI tools, and support.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. There are no lock-in contracts. Cancel with 30 days notice. We\'re confident you\'ll love the results, which is why we don\'t need to trap you.',
  },
  {
    q: 'What if I already have a website?',
    a: 'We can either migrate your existing content to a new premium site, or integrate our AI and booking tools directly into your current site. We\'ll recommend the best path.',
  },
  {
    q: 'How does the AI receptionist work?',
    a: 'The AI is trained on your business information, services, and pricing. It answers customer questions, qualifies leads, and books appointments automatically — 24/7, even when you\'re asleep.',
  },
  {
    q: 'Which industries do you serve?',
    a: 'We specialize in local service businesses including gyms, dental clinics, salons, car rentals, consultants, real estate agents, law firms, and any appointment-based business.',
  },
];

const stats = [
  { value: '70%', label: 'Reduction in no-shows' },
  { value: '40%', label: 'Average revenue increase' },
  { value: '5 days', label: 'Average setup time' },
  { value: '24/7', label: 'AI always working' },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/[0.02] transition-colors duration-200"
      >
        <span className="font-semibold text-white pr-4">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`transition-all duration-300 overflow-hidden ${open ? 'max-h-48' : 'max-h-0'}`}
      >
        <p className="px-6 pb-5 text-slate-400 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background effects */}
        <div className="absolute inset-0 grid-pattern opacity-100" />
        <div className="glow-orb w-[600px] h-[600px] bg-brand-500/10 -top-40 -right-40" />
        <div className="glow-orb w-[500px] h-[500px] bg-blue-600/8 bottom-0 -left-60" />

        <div className="container-xl relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-medium mb-8 animate-fade-in">
              <div className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
              AI Automation for Local Businesses
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 animate-slide-up leading-[1.1]">
              Your business,{' '}
              <span className="gradient-text-blue">running itself</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up">
              One monthly payment. No setup fees. Get a professional website, AI receptionist, booking system, and full automation stack — everything you need to grow on autopilot.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14 animate-slide-up">
              <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
                Book Free Demo
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button onClick={() => handleNav('pricing')} className="btn-secondary btn-large">
                <Play className="w-5 h-5" />
                See Pricing
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              {['No setup fees', 'No contracts', 'Live in 5 days', '24/7 AI support'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual — Dashboard mockup */}
          <div className="mt-20 relative max-w-5xl mx-auto animate-slide-up">
            <div className="gradient-border rounded-2xl p-[1px] shadow-glow-blue-lg">
              <div className="bg-[#0d0d1a] rounded-2xl overflow-hidden">
                {/* Browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/[0.06]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white/[0.05] rounded-md px-4 py-1 text-xs text-slate-500">
                      app.innovatifyai.com/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'New Leads', value: '47', change: '+12%', color: 'text-brand-400' },
                    { label: 'Bookings Today', value: '23', change: '+8%', color: 'text-emerald-400' },
                    { label: 'Revenue MTD', value: '$8,420', change: '+34%', color: 'text-amber-400' },
                    { label: 'Show Rate', value: '94%', change: '+65%', color: 'text-rose-400' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-card p-4">
                      <p className="text-slate-500 text-xs mb-1">{stat.label}</p>
                      <p className={`font-display font-bold text-2xl ${stat.color}`}>{stat.value}</p>
                      <p className="text-emerald-400 text-xs mt-1">{stat.change} vs last month</p>
                    </div>
                  ))}
                </div>

                {/* Chart placeholder */}
                <div className="px-6 pb-6">
                  <div className="glass-card p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-slate-300">Booking Activity</span>
                      <span className="text-xs text-slate-500">Last 30 days</span>
                    </div>
                    <div className="flex items-end gap-1 h-20">
                      {[4, 7, 5, 9, 6, 8, 12, 10, 14, 11, 16, 13, 15, 18, 14, 20, 17, 22, 19, 24, 21, 23, 20, 25, 22, 27, 24, 28, 26, 30].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-brand-500/40 hover:bg-brand-500/70 transition-colors"
                          style={{ height: `${(h / 30) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/[0.06] bg-white/[0.01]">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display font-bold text-4xl md:text-5xl text-white mb-2">{s.value}</p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Industries We Serve</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Built for your business
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Specialized automation systems designed for the unique needs of each industry.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map(({ icon: Icon, label }) => (
              <div key={label} className="glass-card p-5 text-center hover:bg-white/[0.07] hover:border-white/[0.15] transition-all duration-300 group cursor-default">
                <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand-400" />
                </div>
                <p className="text-slate-300 text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-white/[0.01] border-y border-white/[0.04]">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Everything Included</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              One system. Zero gaps.
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Every tool you need to attract, convert, and retain customers — bundled into one seamless platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-card p-6 hover:bg-white/[0.07] hover:border-white/[0.15] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-11 h-11 bg-brand-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4">Customer Stories</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Real results, real businesses
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Hundreds of local businesses have transformed their operations with InnovatifyAI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-card p-8 hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300 relative group">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-500/20 group-hover:text-brand-500/30 transition-colors" />
                <StarRating count={t.rating} />
                <p className="text-slate-300 leading-relaxed mt-4 mb-6 text-[15px]">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-500/30"
                  />
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA Banner */}
      <section className="section-padding bg-white/[0.01] border-y border-white/[0.04]">
        <div className="container-xl">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-600/30 via-brand-500/10 to-transparent" />
            <div className="glow-orb w-96 h-96 bg-brand-500/20 -top-20 -right-20" />
            <div className="relative px-8 py-14 md:px-14 text-center">
              <div className="section-label mb-4 mx-auto w-fit">Simple Pricing</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                Start from just{' '}
                <span className="gradient-text-blue">$197/month</span>
              </h2>
              <p className="text-slate-300 max-w-xl mx-auto mb-8 text-lg">
                No setup fees. No hidden charges. Everything included from day one.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
                  Book Free Demo
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button onClick={() => handleNav('pricing')} className="btn-secondary btn-large">
                  View Plans
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <div className="section-label mb-4">FAQ</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                Common questions
              </h2>
              <p className="text-slate-400">
                Everything you need to know before getting started.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-xl text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
              <span className="text-slate-400 text-sm ml-2">Trusted by 200+ businesses</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to automate your business?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Book a free 30-minute demo. We'll show you exactly what your custom automation system will look like.
            </p>
            <button onClick={() => handleNav('contact')} className="btn-primary btn-large group mx-auto">
              Book Free Demo — No obligation
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="text-slate-500 text-sm mt-4 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              Average response time: under 2 hours
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
