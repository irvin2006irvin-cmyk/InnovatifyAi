import {
  Target,
  Heart,
  Lightbulb,
  Shield,
  ChevronRight,
  CheckCircle,
  TrendingUp,
  Users,
  Globe,
  Award,
  Linkedin,
  Twitter,
} from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const values = [
  {
    icon: Target,
    title: 'Results-First',
    desc: 'We measure our success by your business outcomes — bookings, revenue, time saved. Every feature we build is chosen for maximum real-world impact.',
  },
  {
    icon: Heart,
    title: 'Local Business Advocates',
    desc: 'We believe local businesses are the backbone of every community. Our mission is to give them the same technological advantage as enterprise corporations.',
  },
  {
    icon: Lightbulb,
    title: 'Simplicity by Design',
    desc: 'Technology should make your life easier, not harder. We obsessively simplify complex systems so you can focus on your craft, not your tech stack.',
  },
  {
    icon: Shield,
    title: 'Transparency Always',
    desc: 'No hidden fees, no surprise charges, no lock-in contracts. We earn your trust through honesty and consistently delivering on our promises.',
  },
];

const team = [
  {
    name: 'Alex Rivera',
    role: 'CEO & Co-Founder',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
    bio: 'Former operations director at a national franchise network. Built InnovatifyAI after seeing hundreds of local businesses struggle with outdated tools.',
  },
  {
    name: 'Maya Chen',
    role: 'CTO & Co-Founder',
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
    bio: '10 years in AI/ML at Google and Salesforce. Leads all product development with a focus on making powerful AI accessible to everyday businesses.',
  },
  {
    name: 'James Okafor',
    role: 'Head of Customer Success',
    image: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
    bio: 'Served 300+ local business clients at a digital agency. Ensures every InnovatifyAI customer gets maximum value from their automation system.',
  },
  {
    name: 'Sofia Patel',
    role: 'Head of Design',
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
    bio: 'Award-winning UX designer who believes great design should be the default for small businesses, not a luxury reserved for startups with big budgets.',
  },
];

const milestones = [
  { year: '2021', title: 'Founded', desc: 'InnovatifyAI launched with a mission to democratize AI for local businesses.' },
  { year: '2022', title: '100 Clients', desc: 'Reached our first 100 active clients across 12 different industries.' },
  { year: '2023', title: 'AI Expansion', desc: 'Launched our proprietary AI receptionist and advanced automation stack.' },
  { year: '2024', title: '500+ Clients', desc: 'Expanded to 500+ businesses across the US, UK, Canada, and Australia.' },
  { year: '2025', title: 'Enterprise Launch', desc: 'Introduced enterprise-tier solutions for multi-location and franchise networks.' },
];

const impactStats = [
  { icon: Users, value: '500+', label: 'Businesses Automated' },
  { icon: Globe, value: '12', label: 'Countries Served' },
  { icon: TrendingUp, value: '$12M+', label: 'Revenue Generated for Clients' },
  { icon: Award, value: '4.9/5', label: 'Average Client Rating' },
];

export default function About({ onNavigate }: AboutProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden pt-20">
      {/* Hero */}
      <section className="relative section-padding">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="glow-orb w-[500px] h-[500px] bg-brand-500/8 -top-20 -right-20" />
        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="section-label mb-6">Our Story</div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              We're on a mission to{' '}
              <span className="gradient-text-blue">level the playing field</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed mb-8">
              InnovatifyAI was founded by business operators who watched local businesses struggle while enterprise companies automated everything. We built the solution we wished existed.
            </p>
            <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
              Work With Us
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding border-t border-white/[0.06] bg-white/[0.01]">
        <div className="container-xl">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-label mb-6">Our Mission</div>
              <h2 className="font-display text-4xl font-bold text-white mb-5">
                Enterprise automation, small business price tag
              </h2>
              <p className="text-slate-400 leading-relaxed mb-5">
                The same AI tools that power Fortune 500 companies used to cost hundreds of thousands of dollars to implement. We've changed that.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                We package world-class AI automation into a single, affordable monthly subscription so that every gym owner, dentist, salon, and consultant can compete — and win.
              </p>
              <div className="space-y-3">
                {[
                  'No technical knowledge required',
                  'Full white-glove setup and onboarding',
                  'Ongoing optimization and support',
                  'Always improving with new AI capabilities',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-400 shrink-0" />
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&dpr=2"
                alt="InnovatifyAI team working"
                className="rounded-2xl w-full object-cover h-80 md:h-96"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-white/[0.1]" />
              <div className="absolute -bottom-4 -right-4 glass-card p-4 shadow-xl">
                <p className="text-white font-bold text-2xl">500+</p>
                <p className="text-slate-400 text-sm">businesses transformed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 border-y border-white/[0.06]">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-brand-400" />
                </div>
                <p className="font-display font-bold text-3xl text-white">{value}</p>
                <p className="text-slate-400 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4 mx-auto w-fit">Our Values</div>
            <h2 className="font-display text-4xl font-bold text-white mb-3">What we stand for</h2>
            <p className="text-slate-400 max-w-xl mx-auto">The principles that guide every decision we make.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-8 hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group">
                <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3">{title}</h3>
                <p className="text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white/[0.01] border-y border-white/[0.06]">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4 mx-auto w-fit">Meet the Team</div>
            <h2 className="font-display text-4xl font-bold text-white mb-3">The people behind InnovatifyAI</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Business operators, engineers, and designers obsessed with helping local businesses grow.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="glass-card p-6 text-center hover:border-white/[0.15] transition-all duration-300 group">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-2xl object-cover mx-auto mb-4 ring-2 ring-white/[0.08] group-hover:ring-brand-500/30 transition-all"
                />
                <h3 className="font-semibold text-white">{member.name}</h3>
                <p className="text-brand-400 text-sm mb-3">{member.role}</p>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] transition-all">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] transition-all">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-xl">
          <div className="text-center mb-14">
            <div className="section-label mb-4 mx-auto w-fit">Our Journey</div>
            <h2 className="font-display text-4xl font-bold text-white mb-3">How we got here</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-white/[0.08]" />
              <div className="space-y-8">
                {milestones.map((m) => (
                  <div key={m.year} className="relative flex gap-6 items-start">
                    <div className="relative z-10 w-16 h-16 bg-brand-500/10 border border-brand-500/30 rounded-xl flex items-center justify-center shrink-0">
                      <span className="font-bold text-brand-400 text-xs">{m.year}</span>
                    </div>
                    <div className="glass-card p-5 flex-1">
                      <h3 className="font-semibold text-white mb-1">{m.title}</h3>
                      <p className="text-slate-400 text-sm">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Join the movement
          </h2>
          <p className="text-slate-400 mb-8 text-lg max-w-xl mx-auto">
            Hundreds of local businesses have already transformed their operations. You're next.
          </p>
          <button onClick={() => handleNav('contact')} className="btn-primary btn-large group">
            Book Your Free Demo
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}
