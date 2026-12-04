import { useAsync } from '@/hooks/index.js';
import { getHomeContent } from '@/services/index.js';
import { MESSAGES } from '@/constants/index.js';
import {
  HeroSection,
  AudienceCards,
  ServicesSection,
  WorkShowcase,
  ClientsStrip,
  StrengthsSection,
  CareersCta,
} from '@/features/home/components/index.js';

/** Home page: loads its content and composes the home sections in design order. */
export default function HomePage() {
  const { data: content, error, isLoading, reload } = useAsync(getHomeContent);

  if (isLoading) {
    return (
      <p className="page-state" role="status">
        {MESSAGES.common.loading}
      </p>
    );
  }

  if (error) {
    return (
      <div className="page-state" role="alert">
        <p>{MESSAGES.newsletter.genericError}</p>
        <button type="button" className="btn btn--outline-dark" onClick={reload}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <HeroSection content={content.hero} />
      <AudienceCards items={content.audiences} />
      <ServicesSection content={content.services} />
      <WorkShowcase content={content.work} />
      <ClientsStrip content={content.clients} />
      <StrengthsSection content={content.strengths} />
      <CareersCta content={content.careersCta} />
    </>
  );
}
