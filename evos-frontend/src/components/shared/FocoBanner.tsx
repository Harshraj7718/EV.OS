import { Link } from 'react-router-dom';
import banner from '@/assets/foco-banner.webp';

interface FocoBannerProps {
  /** A route (starts with "/") or an in-page anchor. */
  href: string;
  /** Heading level: h1 when the banner is the page's hero. */
  as?: 'h1' | 'h2';
}

export const FocoBanner = ({ href, as: Heading = 'h2' }: FocoBannerProps) => {
  const image = (
    <img
      src={banner}
      alt="Booklynk EV FOCO franchise. Own the fleet, we run it. Model 1: 100 scooters for ₹70 lakh, ₹4,90,000 return every month. Model 2: 200 scooters for ₹1.4 crore, ₹10,50,000 every month. Setup in 45 days, 5-year contract, area from 2,200 sq ft."
      width={1774}
      height={887}
      decoding="async"
      className="h-auto w-full"
    />
  );
  const className =
    'block overflow-hidden rounded-2xl border border-border shadow-xl shadow-primary/10';

  return (
    <div className="mx-auto max-w-6xl">
      {href.startsWith('/') ? (
        <Link to={href} className={className}>
          {image}
        </Link>
      ) : (
        <a href={href} className={className}>
          {image}
        </a>
      )}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Returns are indicative; final terms are as per the franchise agreement.
      </p>
      {/* The banner's text is too small to read on phones, so repeat the headline there. */}
      <Heading className="mt-6 text-center font-display text-3xl font-bold md:sr-only">
        Own the fleet. We run it.
      </Heading>
      <p className="mt-3 text-center text-sm text-muted-foreground md:hidden">
        Franchise Owned, Company Operated models for electric scooters, with setup in 45 days.
      </p>
    </div>
  );
};
