import { motion } from 'framer-motion';
import {
  Bike,
  Building2,
  Check,
  FileSignature,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Users,
  Wrench,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FocoBanner } from '@/components/shared/FocoBanner';
import { useLeadModal } from '@/context/LeadModalContext';
import { cn } from '@/lib/utils';
import { COMPANY_EMAIL, FOCO_PHONE, toTelHref } from '@/lib/contactInfo';

const MODELS = [
  {
    name: 'Model 1',
    scooters: 100,
    investment: '₹70 lakh',
    monthly: '₹4,90,000',
    yearly: '₹58.8 lakh a year',
    area: '2,200–2,500 sq ft',
    setup: '45 days',
    perScooter: '₹4,900',
    total: '₹2.94 crore',
    payback: '14.3 months',
    paybackMath: '₹70 lakh ÷ ₹4.9 lakh',
    cumulative: [0.59, 1.18, 1.76, 2.35, 2.94],
    featured: false,
  },
  {
    name: 'Model 2',
    scooters: 200,
    investment: '₹1.4 crore',
    monthly: '₹10,50,000',
    yearly: '₹1.26 crore a year',
    area: '4,500–5,000 sq ft',
    setup: '45 days',
    perScooter: '₹5,250',
    total: '₹6.3 crore',
    payback: '13.3 months',
    paybackMath: '₹1.4 crore ÷ ₹10.5 lakh',
    cumulative: [1.26, 2.52, 3.78, 5.04, 6.3],
    featured: true,
  },
];

const ROLES = [
  {
    title: 'You',
    icon: Building2,
    items: [
      'Invest in a fleet of 100 or 200 scooters',
      'Provide the space for the franchise',
      'Receive a return every month',
      'Sign once for a 5-year contract',
    ],
  },
  {
    title: 'BookLynk EV',
    icon: Wrench,
    items: [
      'Sets up the franchise',
      'Hires, trains and supervises the staff',
      'Leases scooters to riders and operates the fleet',
      'Services and repairs the scooters for all five years',
    ],
  },
];

const FLOW = [
  { icon: IndianRupee, title: 'You invest', text: '₹70 lakh or ₹1.4 crore, based on the model' },
  {
    icon: Building2,
    title: 'We set up the hub',
    text: 'Site, staff and scooters are made ready in 45 days',
  },
  { icon: Users, title: 'Riders lease scooters', text: 'We manage the riders and the fleet' },
  { icon: Check, title: 'You get paid', text: '₹4,90,000 or ₹10,50,000 every month' },
];

const NEXT_STEPS = [
  { icon: Bike, title: 'Pick a model', text: '100 or 200 scooters' },
  { icon: MapPin, title: 'Show the space', text: 'Share your location and its area' },
  { icon: FileSignature, title: 'Sign', text: 'One 5-year FOCO agreement' },
  { icon: Wrench, title: 'We launch', text: 'BookLynk EV sets up in 45 days and operates' },
];

const COMPARISON = [
  ['EV scooters', 'scooters'],
  ['Investment', 'investment'],
  ['Area required', 'area'],
  ['Setup time', 'setup'],
  ['Return every month', 'monthly'],
  ['Return per scooter, per month', 'perScooter'],
  ['Total return over 5 years', 'total'],
] as const;

const CHART_MAX = 6.3;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

const StepGrid = ({ steps }: { steps: typeof FLOW }) => (
  <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {steps.map((step, index) => (
      <motion.li key={step.title} {...fadeUp(index * 0.08)} className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <step.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-3xl font-bold text-primary/25" aria-hidden="true">
            {index + 1}
          </span>
        </div>
        <h4 className="mt-4 font-display font-semibold">{step.title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
      </motion.li>
    ))}
  </ol>
);

export const FocoFranchiseSection = ({ showBanner = true }: { showBanner?: boolean }) => {
  const { openModal } = useLeadModal();

  return (
    <section id="foco-franchise" className={cn('pb-24 sm:pb-32', showBanner && 'pt-24 sm:pt-32')}>
      <div className="container space-y-20">
        {showBanner && <FocoBanner href="/franchise" />}

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          {MODELS.map((model, index) => (
            <motion.article
              key={model.name}
              {...fadeUp(index * 0.1)}
              className={cn(
                'glass relative rounded-3xl p-6 sm:p-8',
                model.featured && 'border-primary/50 shadow-primary/10'
              )}
            >
              {model.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Returns more per scooter
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {model.name}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                {model.scooters} scooters for {model.investment}
              </h3>
              <p className="mt-6 text-sm text-muted-foreground">Your return every month</p>
              <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                {model.monthly}
              </p>
              <p className="mt-1 text-sm font-semibold">{model.yearly}</p>
              <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                {[
                  ['Investment', model.investment],
                  ['Fleet', `${model.scooters} EV scooters`],
                  ['Area required', model.area],
                  ['Setup time', model.setup],
                  ['Contract', '5 years'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {ROLES.map((role, index) => (
            <motion.div key={role.title} {...fadeUp(index * 0.1)} className="glass rounded-2xl p-6">
              <h3 className="flex items-center gap-3 font-display text-xl font-bold">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <role.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {role.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {role.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="text-center font-display text-2xl font-bold sm:text-3xl">
            Riders lease the scooters, you receive a monthly return
          </h3>
          <p className="mx-auto mb-8 mt-3 max-w-xl text-center text-sm text-muted-foreground">
            Low-speed electric scooters. No RTO registration is needed.
          </p>
          <StepGrid steps={FLOW} />
        </div>

        <motion.div {...fadeUp()} className="mx-auto max-w-5xl">
          <h3 className="mb-6 text-center font-display text-2xl font-bold sm:text-3xl">
            Compare the models
          </h3>
          <div className="glass overflow-x-auto rounded-2xl">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-4 py-4 font-medium text-muted-foreground sm:px-6">
                    What you get
                  </th>
                  <th scope="col" className="px-4 py-4 font-display font-bold sm:px-6">
                    Model 1
                  </th>
                  <th
                    scope="col"
                    className="bg-primary/10 px-4 py-4 font-display font-bold text-primary sm:px-6"
                  >
                    Model 2
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON.map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row" className="px-4 py-3 font-normal text-muted-foreground sm:px-6">
                      {label}
                    </th>
                    <td className="px-4 py-3 font-semibold sm:px-6">{MODELS[0][key]}</td>
                    <td className="bg-primary/5 px-4 py-3 font-semibold sm:px-6">
                      {MODELS[1][key]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            The 5-year total is the monthly return multiplied by 60 months.
          </p>
        </motion.div>

        <motion.div {...fadeUp()} className="glass mx-auto max-w-5xl rounded-3xl p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            The investment comes back in under 15 months
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span>Total return received, in ₹ crore</span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-muted-foreground/50" /> Model 1
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-primary" /> Model 2
            </span>
          </div>

          <div className="mt-8 grid grid-cols-5 gap-2 sm:gap-6">
            {MODELS[0].cumulative.map((_, year) => (
              <div key={year}>
                <div className="flex h-52 items-end justify-center gap-1 border-b border-border">
                  {MODELS.map((model) => (
                    <div
                      key={model.name}
                      className="flex h-full w-1/2 max-w-10 flex-col items-center justify-end"
                    >
                      <span className="mb-1 text-[10px] font-semibold sm:text-xs">
                        <span className="sr-only">{model.name}: ₹</span>
                        {model.cumulative[year].toFixed(2)}
                        <span className="sr-only"> crore</span>
                      </span>
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{
                          height: `${(model.cumulative[year] / CHART_MAX) * 88}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: year * 0.1, ease: 'easeOut' }}
                        className={cn(
                          'w-full rounded-t-md',
                          model.featured ? 'bg-primary' : 'bg-muted-foreground/50'
                        )}
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">Year {year + 1}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {MODELS.map((model) => (
              <div key={model.name} className="rounded-xl border border-border bg-muted/40 p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {model.name} payback
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-primary">{model.payback}</p>
                <p className="text-xs text-muted-foreground">{model.paybackMath}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Assumes the same return every month for 60 months. Returns are indicative; final terms
            are as per the franchise agreement.
          </p>
        </motion.div>

        <div id="foco-contact" className="scroll-mt-24">
          <h3 className="mb-8 text-center font-display text-2xl font-bold sm:text-3xl">
            Choose your model and talk to us
          </h3>
          <StepGrid steps={NEXT_STEPS} />
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="glow-primary" asChild>
              <a href={toTelHref(FOCO_PHONE)}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {FOCO_PHONE}
              </a>
            </Button>
            <Button size="lg" variant="outline" onClick={() => openModal('Franchise')}>
              Enquire about franchise
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <a href={`mailto:${COMPANY_EMAIL}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                {COMPANY_EMAIL}
              </a>
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Visit: Tower-01, 1016, Assotech Business Cresterra, Sector 135, Noida 201301
          </p>
        </div>
      </div>
    </section>
  );
};
