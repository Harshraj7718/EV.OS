import { FocoFranchiseSection } from '@/components/sections/FocoFranchiseSection';
import { FocoBanner } from '@/components/shared/FocoBanner';
import { SEO } from '@/components/shared/SEO';

export const Franchise = () => (
  <div>
    <SEO
      title="EV Scooter FOCO Franchise | Booklynk EV"
      description="Booklynk EV's FOCO franchise models for 100 or 200 electric scooters: investment, space required, 45-day setup and how the company operates the fleet."
      path="/franchise"
    />
    <div className="container pb-16 pt-28">
      <FocoBanner as="h1" href="#foco-contact" />
    </div>
    <FocoFranchiseSection showBanner={false} />
  </div>
);

export default Franchise;
