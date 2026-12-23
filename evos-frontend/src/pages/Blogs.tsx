import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { CTASection } from '@/components/sections/CTASection';
import { SEO } from '@/components/shared/SEO';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: { src: string; alt: string; author: string; license: string; sourceUrl: string };
  sources?: { label: string; url: string }[];
}

const POSTS: BlogPost[] = [
  {
    slug: 'india-ev-news-december-2026',
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Battery_scooty_price.jpg/960px-Battery_scooty_price.jpg',
      alt: 'An electric scooter parked in the desert beside two camels',
      author: 'Ayshraj2T',
      license: 'CC0',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=165287722',
    },
    title: 'India EV Update, December 2026: Record Sales, Bigger Delivery Fleets and New Rules',
    date: '23 December 2026',
    readTime: '3 min read',
    excerpt:
      'Electric two-wheelers have crossed 20 lakh registrations this year, delivery fleets are scaling up, and a Delhi-NCR deadline arrives on 1 January. Here is what it means for fleet operations.',
    content: [
      "Sales: India registered about 20.2 lakh electric two-wheelers between January and November 2026, already well above the 13.4 lakh of all of 2025, according to Evelectree. November alone added about 2.24 lakh, 79% more than November 2025. December's figures are still to come.",
      'Delivery fleets: Flipkart said on 23 November that it had doubled its last-mile electric fleet to 42,000 vehicles for the festive season, up from over 20,000 in 2025. In its survey of more than 9,400 delivery partners, 59% of EV riders named cost savings as a key reason for using one.',
      'Delhi-NCR deadline: under a Commission for Air Quality Management (CAQM) direction, the temporary allowance for delivery and e-commerce aggregators to add BS-VI two-wheelers to their fleets ends on 31 December 2026. From 1 January 2027 they can no longer onboard them. A Digital Commerce Coalition report says high upfront costs, limited charging and battery swapping, and low awareness of incentives are still holding adoption back.',
      'Subsidy: Autocar India reported in August that the PM E-DRIVE incentive for electric two-wheelers was extended to 31 March 2028, at Rs 2,500 per kWh up to Rs 5,000 per vehicle. It applies only to eligible registered models and can close earlier if the funds run out, so check the official portal before counting on it.',
      'What it means for operators: demand for electric delivery vehicles is growing, especially around Delhi-NCR, but results still depend on the basics: keeping vehicles in use, maintaining batteries, having reliable charging or swapping, and supporting riders. Market growth on its own does not guarantee returns on any investment.',
    ],
    sources: [
      {
        label: 'Evelectree: electric two-wheeler registrations in 2026',
        url: 'https://evelectree.com/article/electric-two-wheeler-registrations-cross-20-lakh-2026-1395',
      },
      {
        label: 'Logistics Insider: Flipkart EV fleet',
        url: 'https://www.logisticsinsider.in/flipkart-ev-fleet-42000/',
      },
      {
        label: 'All India Radio News: CAQM rules for NCR aggregators',
        url: 'https://www.newsonair.gov.in/caqm-bans-new-petrol-diesel-2-wheelers-lcvs-for-aggregators-in-ncr-from-jan',
      },
      {
        label: 'Business News Week: EV adoption in Delhi-NCR delivery',
        url: 'https://businessnewsweek.in/business/electrifying-the-last-mile-ev-adoption-in-delhi-ncrs-delivery-economy/',
      },
      {
        label: 'Autocar India: PM E-DRIVE extension',
        url: 'https://www.autocarindia.com/industry-amp/pm-e-drive-subsidy-for-electric-two-wheelers-extended-to-march-2028-440459',
      },
    ],
  },
  {
    slug: 'ev-fleet-leasing-asset-class',
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Optima_Plus_%28Hero_Electric%2C_India%29.jpg/960px-Optima_Plus_%28Hero_Electric%2C_India%29.jpg',
      alt: 'A Hero Electric scooter parked beside water in India',
      author: 'Viswaprabha',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=16665417',
    },
    title: "Why EV Fleet Leasing Is India's Next Big Asset Class",
    date: '15 August 2026',
    readTime: '4 min read',
    excerpt:
      'Electric vehicles are shifting from a green-tech story to a yield-generating asset class. Here is why fleet leasing sits at the center of that shift.',
    content: [
      "India's EV adoption curve is steep, but the biggest bottleneck isn't demand — it's who owns and operates the vehicles. Fleet leasing solves that by separating vehicle ownership from vehicle operations: an investor owns the asset, an operator like Booklynk EV deploys and manages it commercially, and the investor earns a predictable monthly rental in return.",
      'This model already works at scale in aviation, shipping, and commercial trucking. EV fleet leasing applies the same logic to electric scooters and, eventually, bikes and delivery vehicles — turning a depreciating physical asset into a structured income stream, backed by real commercial deployment rather than speculation.',
      "For investors, that means exposure to India's EV growth story without having to operate a single vehicle themselves.",
    ],
  },
  {
    slug: 'how-booklynk-manages-fleet',
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Gogoro_station_in_Zhongzhen_district_Taipei_February_2026.jpg/960px-Gogoro_station_in_Zhongzhen_district_Taipei_February_2026.jpg',
      alt: 'A scooter battery-swapping station in Taipei',
      author: '4300streetcar',
      license: 'CC BY 4.0',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=185136099',
    },
    title: 'How Booklynk EV Vets and Manages Its Fleet',
    date: '2 August 2026',
    readTime: '5 min read',
    excerpt:
      'From procurement to daily deployment, here is what actually happens to an EV after an investor buys it.',
    content: [
      'Every EV that enters the Booklynk fleet goes through the same lifecycle: procurement and quality checks, insurance registration, commercial deployment into our rider and logistics network, and ongoing maintenance tracking.',
      'Our operations team monitors utilization and battery health across the fleet, schedules preventive maintenance before it becomes a breakdown, and handles the insurance claims process directly if an accident or theft occurs — so investors never have to deal with day-to-day vehicle operations themselves.',
      'This operational layer is what turns a single EV purchase into a hands-off investment: the owner holds the asset, Booklynk runs it.',
    ],
  },
  {
    slug: 'understanding-roi-rental-buyback',
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/E-Scooter_Battery-Swap-Station_Beijing_March_2024.jpg/960px-E-Scooter_Battery-Swap-Station_Beijing_March_2024.jpg',
      alt: 'Battery-swapping cabinets for electric scooters in Beijing',
      author: 'Coronium',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=146598710',
    },
    title: 'Understanding ROI, Rental Income and Buyback in EV Investments',
    date: '20 July 2026',
    readTime: '6 min read',
    excerpt:
      'A plain-language walkthrough of how monthly rental, contract length, and end-of-term buyback combine to determine your total return.',
    content: [
      'Three numbers determine the return on an EV investment: the upfront investment amount, the monthly rental paid over the contract term, and the buyback or salvage value at the end of the term.',
      'Monthly rental is the recurring income paid for as long as the vehicle is commercially deployed, governed by the terms in the formal agreement. Multiply that by the contract length (typically 4 years, or 48 months) to get total rental income. Add the applicable end-of-contract buyback value, and you arrive at total returns against the original investment.',
      "Every plan on our Investment Plans page shows this breakdown explicitly — investment amount, monthly rental, and projected ROI — so there's no guesswork before you commit. Always read the formal agreement for the exact terms that apply to your plan.",
    ],
  },
  {
    slug: 'roadmap-scooters-to-nationwide',
    image: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Noida_expressway.jpg',
      alt: 'Traffic on the Noida expressway',
      author: 'Amit.pratap1988',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=39466612',
    },
    title: 'The Road Ahead: From Scooters to Nationwide EV Infrastructure',
    date: '5 July 2026',
    readTime: '3 min read',
    excerpt:
      "We're starting with EV scooters in Noida and Gurgaon. Here is how that scales into the rest of the roadmap.",
    content: [
      "Booklynk EV's rollout today is EV scooters deployed across Noida and Gurgaon — deliberately narrow, so we can prove out fleet operations, rental economics, and investor experience in a contained market before expanding.",
      'The roadmap from here scales in stages: EV bikes next, followed by cargo vehicles for last-mile logistics, then auto rickshaws and mini delivery vans, and eventually a nationwide EV infrastructure footprint spanning every major Indian city.',
      'Each stage reuses the same core model — investor-owned assets, professionally managed fleet operations, and transparent rental income — just applied to a wider range of vehicle types and cities.',
    ],
  },
];

export const Blogs = () => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <div>
      <SEO
        title="Blog | Booklynk EV"
        description="Notes from the Booklynk EV team on the EV investment model, fleet operations, and where India's electric-mobility industry is headed."
        path="/blogs"
      />
      <PageHero
        eyebrow="Blog"
        title="Insights on EV Investing & Fleet Operations"
        description="Notes from the Booklynk EV team on the EV investment model, fleet operations, and where the industry is headed."
        watermark="Blog"
      />

      <section className="pb-24 sm:pb-32">
        <div className="container">
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {POSTS.map((post, index) => (
              <motion.button
                key={post.slug}
                type="button"
                onClick={() => setActivePost(post)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
                className={cn(
                  'glass flex flex-col overflow-hidden rounded-2xl p-6 text-left transition-shadow hover:shadow-lg hover:shadow-primary/10',
                  index === 0 && 'border-primary/50 sm:col-span-2'
                )}
              >
                <img
                  src={post.image.src}
                  alt={post.image.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    '-mx-6 -mt-6 mb-5 h-44 w-[calc(100%+3rem)] max-w-none object-cover',
                    index === 0 && 'sm:h-72'
                  )}
                />
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <span className="mt-4 text-sm font-semibold text-primary">Read article →</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={activePost !== null} onOpenChange={(open) => !open && setActivePost(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{activePost?.title}</DialogTitle>
            {activePost && (
              <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePost.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePost.readTime}
                </span>
              </div>
            )}
          </DialogHeader>
          {activePost && (
            <figure>
              <img
                src={activePost.image.src}
                alt={activePost.image.alt}
                className="aspect-video w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                Illustrative photo:{' '}
                <a
                  href={activePost.image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {activePost.image.author}, {activePost.image.license}, via Wikimedia Commons
                </a>
              </figcaption>
            </figure>
          )}
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {activePost?.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {activePost?.sources && (
              <div className="border-t border-border pt-4 text-xs">
                <p className="font-semibold text-foreground">Sources</p>
                <ul className="mt-2 space-y-1">
                  {activePost.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline-offset-4 hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <CTASection />
    </div>
  );
};

export default Blogs;
