import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ChevronRight,
  MessageSquare,
  Calendar,
  Loader2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const industries = [
  'Gym / Fitness Studio',
  'Dental Clinic',
  'Hair Salon / Barbershop',
  'Car Rental',
  'Consultant / Coach',
  'Spa / Beauty',
  'Medical Clinic',
  'Real Estate',
  'Law Firm',
  'Other',
];

const plans = ['Starter ($197/mo)', 'Growth ($347/mo)', 'Enterprise ($597/mo)', 'Not sure yet'];

interface FormData {
  name: string;
  email: string;
  phone: string;
  business_name: string;
  industry: string;
  plan_interest: string;
  message: string;
}

const defaultForm: FormData = {
  name: '',
  email: '',
  phone: '',
  business_name: '',
  industry: '',
  plan_interest: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.business_name) {
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    try {
      const { error: dbError } = await supabase.from('contact_submissions').insert([form]);
      if (dbError) throw dbError;
      setSubmitted(true);
      setForm(defaultForm);
    } catch {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.06] transition-all duration-200 text-sm';

  return (
    <div className="overflow-hidden pt-20">
      {/* Header */}
      <section className="relative section-padding">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="glow-orb w-[500px] h-[500px] bg-brand-500/8 -top-20 left-0" />
        <div className="container-xl relative z-10 text-center">
          <div className="section-label mb-4 mx-auto w-fit">Get in Touch</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Book your free demo
          </h1>
          <p className="text-slate-400 text-xl max-w-xl mx-auto">
            See exactly what your business's AI automation system will look like. No commitment required.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-28 border-t border-white/[0.06]">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left info panel */}
            <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-28">
              {/* What to expect */}
              <div className="glass-card p-7">
                <h3 className="font-display font-bold text-xl text-white mb-5 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-brand-400" />
                  What to expect
                </h3>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Submit your request', desc: 'Fill in the form and we\'ll reach out within 2 hours.' },
                    { step: '02', title: '30-min strategy call', desc: 'We learn about your business, goals, and challenges.' },
                    { step: '03', title: 'Live demo', desc: 'We show you a preview of your custom system — live.' },
                    { step: '04', title: 'No-pressure decision', desc: 'You decide when you\'re ready. No hard sell, ever.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-8 h-8 bg-brand-500/10 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-brand-400">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{item.title}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact info */}
              <div className="glass-card p-7 space-y-5">
                <h3 className="font-display font-bold text-xl text-white mb-1">Contact info</h3>
                {[
                  { icon: Mail, label: 'hello@innovatifyai.com', href: 'mailto:hello@innovatifyai.com' },
                  { icon: Phone, label: '+1 (888) 555-0198', href: 'tel:+18885550198' },
                  { icon: MapPin, label: 'San Francisco, CA', href: '#' },
                  { icon: Clock, label: 'Mon–Fri, 9am–6pm PT', href: '#' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
                  >
                    <div className="w-9 h-9 bg-white/[0.04] rounded-lg flex items-center justify-center group-hover:bg-brand-500/10 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{label}</span>
                  </a>
                ))}
              </div>

              {/* Response time */}
              <div className="flex items-center gap-3 px-5 py-4 bg-emerald-500/[0.08] border border-emerald-500/20 rounded-xl">
                <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shrink-0" />
                <p className="text-emerald-300 text-sm">
                  <strong>Average response time: &lt;2 hours</strong> during business hours
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="glass-card p-12 text-center">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h2 className="font-display text-3xl font-bold text-white mb-3">
                    Request received!
                  </h2>
                  <p className="text-slate-400 text-lg mb-2">
                    We'll reach out within 2 business hours to schedule your free demo.
                  </p>
                  <p className="text-slate-500 text-sm mb-8">
                    Check your inbox for a confirmation email.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Submit another request
                  </button>
                </div>
              ) : (
                <div className="glass-card p-8 md:p-10">
                  <h2 className="font-display text-2xl font-bold text-white mb-2">Book Free Demo</h2>
                  <p className="text-slate-400 text-sm mb-8">
                    Fields marked <span className="text-rose-400">*</span> are required.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Your name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Alex Johnson"
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Email address <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="alex@yourbusiness.com"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Business name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="business_name"
                          value={form.business_name}
                          onChange={handleChange}
                          placeholder="FitZone Gym"
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Phone number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Industry
                        </label>
                        <select
                          name="industry"
                          value={form.industry}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="">Select your industry</option>
                          {industries.map((ind) => (
                            <option key={ind} value={ind}>{ind}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 text-sm font-medium mb-2">
                          Interested plan
                        </label>
                        <select
                          name="plan_interest"
                          value={form.plan_interest}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="">Select a plan</option>
                          {plans.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-2">
                        Tell us about your business
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="What's your biggest challenge right now? What would you most like to automate?"
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 px-4 py-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary btn-large w-full justify-center group disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Book Free Demo
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>

                    <p className="text-slate-600 text-xs text-center">
                      No spam. No contracts. We respect your privacy. Unsubscribe anytime.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ mini section */}
      <section className="section-padding border-t border-white/[0.06] bg-white/[0.01]">
        <div className="container-xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-white mb-2">Still have questions?</h2>
            <p className="text-slate-400">We're happy to help.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { q: 'Is the demo really free?', a: '100%. No credit card needed, no strings attached. Just a conversation about your business.' },
              { q: 'How quickly can we go live?', a: 'Most businesses are fully live within 5-7 business days of signing up.' },
              { q: 'What if I have more questions?', a: 'Email us at hello@innovatifyai.com and we\'ll get back to you within a few hours.' },
            ].map(({ q, a }) => (
              <div key={q} className="glass-card p-5">
                <h4 className="font-semibold text-white text-sm mb-2 flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                  {q}
                </h4>
                <p className="text-slate-400 text-sm pl-6">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
