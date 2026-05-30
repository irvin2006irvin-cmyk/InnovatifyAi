import {
  Globe,
  Bot,
  Calendar,
  Bell,
  Users,
  BarChart3,
  TrendingUp,
  Shield,
  ChevronRight,
  CheckCircle,
  Zap,
  Smartphone,
  Search,
  MessageSquare,
  RefreshCw,
  Lock,
} from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    icon: Globe,
    title: 'Professional Website',
    tagline: 'Your digital storefront — built to convert',
    desc: 'We design and build a custom, mobile-first website that looks premium and performs even better. Includes domain registration, hosting, and SSL certificate — all managed for you.',
    features: [
      'Custom design tailored to your brand',
      'Mobile-first, responsive layout',
      'Domain name & hosting included',
      'SSL security certificate',
      'SEO-optimized structure',
      'Fast page load speeds',
      'Google Analytics integration',
      'Regular content updates',
    ],
    color: 'from-brand-500/20 to-brand-600/5',
    accent: 'text-brand-400',
    badge: 'Core',
  },
  {
    icon: Bot,
    title: 'AI Receptionist',
    tagline: 'Your 24/7 front desk — automated',
    desc: 'A trained AI assistant that knows your business inside out. It handles inquiries, qualifies leads, answers questions, and books appointments — around the clock, without any staff.',
    features: [
      'Trained on your business details',
      'Natural language understanding',
      'Lead qualification & scoring',
      'Appointment booking automation',
      'Handles FAQs automatically',
      'Escalates complex queries to you',
      'Multi-language support',
      'Continuous learning & improvement',
    ],
    color: 'from-emerald-500/20 to-emerald-600/5',
    accent: 'text-emerald-400',
    badge: 'AI',
  },
  {
    icon: Calendar,
    title: 'Booking System',
    tagline: 'Smart scheduling — zero friction',
    desc: 'Let customers book appointments online in seconds. Real-time availability, instant confirmations, and seamless calendar sync make managing your schedule effortless.',
    features: [
      'Online booking 24/7',
      'Real-time availability display',
      'Google Calendar sync',
      'Multiple service types',
      'Staff & resource management',
      'Payment deposits at booking',
      'Recurring appointment support',
      'Waitlist management',
    ],
    color: 'from-amber-500/20 to-amber-600/5',
    accent: 'text-amber-400',
    badge: 'Core',
  },
  {
    icon: Bell,
    title: 'Appointment Reminders',
    tagline: 'Eliminate no-shows — automatically',
    desc: 'Smart, automated reminder sequences sent via SMS and email at exactly the right times. Reduce no-shows by up to 70% and save hours of manual follow-up every week.',
    features: [
      'Automated SMS & email reminders',
      'Customizable reminder timing',
      'Confirmation & rescheduling links',
      'Two-way SMS replies',
      'No-show follow-up sequences',
      'Personalized message templates',
      'Delivery tracking & reporting',
      'Unsubscribe management',
    ],
    color: 'from-rose-500/20 to-rose-600/5',
    accent: 'text-rose-400',
    badge: 'Core',
  },
  {
    icon: TrendingUp,
    title: 'Lead Capture',
    tagline: 'Turn visitors into customers — automatically',
    desc: 'Intelligent lead capture forms and follow-up automation that converts website visitors into booked appointments. Every lead is followed up with, every time.',
    features: [
      'Smart lead capture forms',
      'Automated follow-up sequences',
      'Lead scoring & prioritization',
      'CRM integration',
      'Source tracking & attribution',
      'A/B testing for forms',
      'Referral tracking',
      'Conversion rate reporting',
    ],
    color: 'from-sky-500/20 to-sky-600/5',
    accent: 'text-sky-400',
    badge: 'Growth',
  },
  {
    icon: Users,
    title: 'Customer Portal',
    tagline: 'Self-service for your clients',
    desc: 'Clients get their own branded portal where they can view appointments, access past history, manage their profile, and book or reschedule — without calling you.',
    features: [
      'Branded customer portal',
      'Appointment history & upcoming',
      'Online rebooking & cancellation',
      'Profile management',
      'Invoice & payment history',
      'Direct messaging',
      'Loyalty rewards tracking',
      'Mobile-optimized experience',
    ],
    color: 'from-violet-500/20 to-violet-600/5',
    accent: 'text-violet-400',
    badge: 'Premium',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    tagline: 'Know your numbers — always',
    desc: 'A beautiful, real-time dashboard showing all the metrics that matter: revenue, bookings, lead sources, conversion rates, and trends — all in one place.',
    features: [
      'Real-time revenue tracking',
      'Booking & cancellation metrics',
      'Lead source attribution',
      'Customer lifetime value',
      'Staff performance metrics',
      'Monthly & yearly trends',
      'Exportable reports',
      'Custom KPI alerts',
    ],
    color: 'from-teal-500/20 to-teal-600/5',
    accent: 'text-teal-400',
    badge: 'Insights',
  },
  {
    icon: Shield,
    title: 'Ongoing Support',
    tagline: 'We\'re your tech team — permanently',
    desc: 'Dedicated support from a real team who knows your setup. Need a page updated, a new service added, or a question answered? We handle it fast.',
    features: [
      'Dedicated account manager',
      'Priority support queue',
      'Unlimited content updates',
      'Monthly strategy reviews',
      'New feature rollouts',
      'Performance monitoring',
      'Security & uptime monitoring',
      '30-day satisfaction guarantee',
    ],
    color: 'from-orange-500/20 to-orange-600/5',
    accent: 'text-orange-400',
    badge: 'Support',
  },
];

const addOns = [
  { icon: Smartphone, title: 'Mobile App', desc: 'Branded iOS & Android app for your business and customers.' },
  { icon: Search, title: 'SEO Package', desc: 'Monthly SEO work to rank higher in local search results.' },
  { icon: MessageSquare, title: 'Review Management', desc: 'Automated review requests and reputation monitoring.' },
  { icon: RefreshCw, title: 'Social Posting', desc: 'Automated social media content creation and scheduling.' },
  { icon: Lock, title: 'Membership Portal', desc: 'Sell memberships, subscriptions, and recurring packages.' },
  { icon: Zap, title: 'Custom Integrations', desc: 'Connect to your existing tools and third-party software.' },
];

export default function Services({ onNavigate }: ServicesProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden pt-20">
      {/* Header */}
      <section className="relative section-padding">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="glow-orb w-[500px] h-[500px] bg-brand-500/8 -top-20 right-0" />
        <div className="container-xl relative z-10 text-center">
          <div className="section-label mb-4 mx-auto w-fit">Our Services</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
            Everything your business needs
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-8">
            Eight core systems bundled into one monthly plan. No piecing together tools from different vendors.
          </p>
          <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
            Book Free Demo
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-xl">
          <div className="space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={service.title}
                  className="glass-card p-8 md:p-10 hover:border-white/[0.15] transition-all duration-300"
                >
                  <div className={`grid md:grid-cols-2 gap-10 items-center ${isEven ? '' : 'md:[&>*:first-child]:order-2'}`}>
                    {/* Info */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center`}>
                          <Icon className={`w-6 h-6 ${service.accent}`} />
                        </div>
                        <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-white/[0.05] ${service.accent}`}>
                          {service.badge}
                        </span>
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white mb-2">{service.title}</h2>
                      <p className={`font-medium mb-4 ${service.accent}`}>{service.tagline}</p>
                      <p className="text-slate-400 leading-relaxed mb-6">{service.desc}</p>
                      <button onClick={() => handleNav('contact')} className="btn-secondary text-sm">
                        Learn more
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5">
                          <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${service.accent}`} />
                          <span className="text-slate-300 text-sm">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding bg-white/[0.01] border-y border-white/[0.06]">
        <div className="container-xl">
          <div className="text-center mb-12">
            <div className="section-label mb-4 mx-auto w-fit">Optional Add-ons</div>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Power up your plan</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Enhance your automation stack with optional modules as your business grows.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {addOns.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-6 hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group">
                <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-slate-400 mb-8 text-lg max-w-xl mx-auto">
            Book a free demo and see your custom system come to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
              Book Free Demo
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button onClick={() => handleNav('pricing')} className="btn-secondary btn-large">
              View Pricing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
