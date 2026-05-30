import { useState } from 'react';
import {
  CheckCircle,
  ChevronRight,
  X,
  Star,
  Zap,
  Crown,
  Building2,
} from 'lucide-react';

interface PricingProps {
  onNavigate: (page: string) => void;
}

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: 197,
    tagline: 'Perfect for solo operators & small businesses',
    color: 'border-white/[0.08]',
    accentColor: 'text-brand-400',
    bgAccent: 'bg-brand-500/10',
    badgeColor: 'bg-brand-500/10 text-brand-400',
    features: [
      'Professional 5-page website',
      'Domain & hosting included',
      'SSL certificate',
      'AI receptionist (basic)',
      'Online booking system',
      'Email appointment reminders',
      'Basic lead capture form',
      'Google Analytics setup',
      'Monthly support calls',
      'Email & chat support',
    ],
    notIncluded: [
      'SMS reminders',
      'Customer portal',
      'Advanced analytics',
      'Multi-staff management',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    icon: Star,
    price: 347,
    tagline: 'Most popular — ideal for growing businesses',
    color: 'border-brand-500/50',
    accentColor: 'text-brand-400',
    bgAccent: 'bg-brand-500/20',
    badgeColor: 'bg-brand-500 text-white',
    features: [
      'Professional 10-page website',
      'Domain & hosting included',
      'SSL certificate',
      'AI receptionist (advanced)',
      'Full booking system',
      'SMS + email reminders',
      'Advanced lead capture',
      'Customer portal',
      'Analytics dashboard',
      'Multi-staff management',
      'Review request automation',
      'Bi-weekly support calls',
      'Priority support',
    ],
    notIncluded: [
      'Custom integrations',
      'Branded mobile app',
    ],
    cta: 'Book Free Demo',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: 597,
    tagline: 'Full-scale automation for established businesses',
    color: 'border-amber-500/30',
    accentColor: 'text-amber-400',
    bgAccent: 'bg-amber-500/10',
    badgeColor: 'bg-amber-500/10 text-amber-400',
    features: [
      'Unlimited pages website',
      'Domain & hosting included',
      'SSL certificate',
      'AI receptionist (enterprise)',
      'Full booking & scheduling',
      'SMS + email + WhatsApp reminders',
      'Advanced lead capture & CRM',
      'Full customer portal',
      'Custom analytics & reporting',
      'Unlimited staff management',
      'Social media automation',
      'Custom integrations',
      'Weekly strategy calls',
      'Dedicated account manager',
      '24/7 priority support',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    popular: false,
  },
];

const compareFeatures = [
  { label: 'Professional Website', starter: true, growth: true, enterprise: true },
  { label: 'Domain & Hosting', starter: true, growth: true, enterprise: true },
  { label: 'AI Receptionist', starter: 'Basic', growth: 'Advanced', enterprise: 'Enterprise' },
  { label: 'Online Booking System', starter: true, growth: true, enterprise: true },
  { label: 'Email Reminders', starter: true, growth: true, enterprise: true },
  { label: 'SMS Reminders', starter: false, growth: true, enterprise: true },
  { label: 'WhatsApp Reminders', starter: false, growth: false, enterprise: true },
  { label: 'Lead Capture', starter: 'Basic', growth: 'Advanced', enterprise: 'Full CRM' },
  { label: 'Customer Portal', starter: false, growth: true, enterprise: true },
  { label: 'Analytics Dashboard', starter: 'Basic', growth: 'Full', enterprise: 'Custom' },
  { label: 'Multi-staff Management', starter: false, growth: true, enterprise: true },
  { label: 'Review Automation', starter: false, growth: true, enterprise: true },
  { label: 'Social Media Automation', starter: false, growth: false, enterprise: true },
  { label: 'Custom Integrations', starter: false, growth: false, enterprise: true },
  { label: 'Support', starter: 'Email & Chat', growth: 'Priority', enterprise: '24/7 Dedicated' },
];

function FeatureCell({ value }: { value: boolean | string }) {
  if (value === false) return <X className="w-4 h-4 text-slate-600 mx-auto" />;
  if (value === true) return <CheckCircle className="w-4 h-4 text-brand-400 mx-auto" />;
  return <span className="text-slate-300 text-sm">{value}</span>;
}

export default function Pricing({ onNavigate }: PricingProps) {
  const [annually, setAnnually] = useState(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden pt-20">
      {/* Header */}
      <section className="relative section-padding">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="glow-orb w-[500px] h-[500px] bg-brand-500/8 -top-20 left-1/2 -translate-x-1/2" />
        <div className="container-xl relative z-10 text-center">
          <div className="section-label mb-4 mx-auto w-fit">Transparent Pricing</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            One price. Everything included.
          </h1>
          <p className="text-slate-400 text-xl max-w-xl mx-auto mb-8">
            No setup fees. No hidden charges. Cancel anytime. Pick the plan that fits your business.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-white/[0.05] rounded-full p-1.5 border border-white/[0.08]">
            <button
              onClick={() => setAnnually(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                !annually ? 'bg-brand-500 text-white shadow-glow-blue' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnually(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                annually ? 'bg-brand-500 text-white shadow-glow-blue' : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 border-t border-white/[0.06]">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-4">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const price = annually ? Math.round(plan.price * 0.8) : plan.price;
              return (
                <div
                  key={plan.name}
                  className={`relative glass-card rounded-2xl p-8 border ${plan.color} transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                    plan.popular ? 'ring-2 ring-brand-500/50 shadow-glow-blue' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-brand-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-glow-blue">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 ${plan.bgAccent} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${plan.accentColor}`} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-lg">{plan.name}</h3>
                    </div>
                  </div>

                  <div className="mb-2">
                    <span className="font-display font-bold text-5xl text-white">${price}</span>
                    <span className="text-slate-400 ml-2">/month</span>
                  </div>
                  {annually && (
                    <p className="text-emerald-400 text-xs mb-2">You save ${Math.round(plan.price * 0.2 * 12)}/year</p>
                  )}
                  <p className="text-slate-400 text-sm mb-6">{plan.tagline}</p>

                  <button
                    onClick={() => handleNav('contact')}
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                      plan.popular
                        ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-glow-blue hover:shadow-glow-blue-lg'
                        : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.1]'
                    }`}
                  >
                    {plan.cta}
                  </button>

                  <div className="space-y-3 flex-1">
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Included:</p>
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${plan.accentColor}`} />
                        <span className="text-slate-300 text-sm">{feat}</span>
                      </div>
                    ))}
                    {plan.notIncluded.length > 0 && (
                      <>
                        <div className="border-t border-white/[0.06] my-4" />
                        {plan.notIncluded.map((feat) => (
                          <div key={feat} className="flex items-start gap-2.5">
                            <X className="w-4 h-4 mt-0.5 shrink-0 text-slate-600" />
                            <span className="text-slate-600 text-sm">{feat}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* No setup fees banner */}
          <div className="mt-10 glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="font-semibold text-white">No setup fees, ever</p>
                <p className="text-slate-400 text-sm">Pay only your monthly plan. We absorb all setup and onboarding costs.</p>
              </div>
            </div>
            <button onClick={() => handleNav('contact')} className="btn-primary shrink-0">
              Book Free Demo <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-white/[0.01] border-y border-white/[0.06]">
        <div className="container-xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Compare plans</h2>
            <p className="text-slate-400">Full feature breakdown across all plans.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr>
                  <th className="text-left py-4 px-4 text-slate-400 font-medium text-sm w-1/2">Feature</th>
                  {['Starter', 'Growth', 'Enterprise'].map((name) => (
                    <th key={name} className="py-4 px-4 text-center text-sm font-semibold text-white">{name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`${i % 2 === 0 ? 'bg-white/[0.02]' : ''} border-b border-white/[0.04]`}
                  >
                    <td className="py-3.5 px-4 text-slate-300 text-sm">{row.label}</td>
                    <td className="py-3.5 px-4 text-center">
                      <FeatureCell value={row.starter} />
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <FeatureCell value={row.growth} />
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <FeatureCell value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Custom / Enterprise */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="glass-card p-10 md:p-14 text-center relative overflow-hidden">
            <div className="glow-orb w-64 h-64 bg-brand-500/15 -top-10 -right-10" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Building2 className="w-7 h-7 text-amber-400" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                Multi-location or franchise?
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-8 text-lg">
                Managing multiple locations or a franchise network? We build custom enterprise solutions at volume pricing.
              </p>
              <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
                Talk to Sales
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
