import { Helmet } from 'react-helmet';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import AboutSection from '@/components/home/AboutSection';
import ProgramsSection from '@/components/home/ProgramsSection';
import ExploreSection from '@/components/home/ExploreSection';
import QuoteBanner from '@/components/home/QuoteBanner';
import MediaUpdates from '@/components/home/MediaUpdates';
import Newsletter from '@/components/home/Newsletter';
import WatchLiveButton from '@/components/WatchLiveButton';

const DESCRIPTION =
  'ISKCON Juhu is a spiritual home in the heart of Mumbai — daily darshan, free prasadam, ' +
  'Bhagavad Gita classes, festivals and seva opportunities for every seeker.';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>ISKCON Juhu - A Spiritual Home in the Heart of Mumbai</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content="ISKCON Juhu - A Spiritual Home in the Heart of Mumbai" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        {/* Theme colour matches the mantra bar so mobile browser chrome blends in */}
        <meta name="theme-color" content="#31052D" />
      </Helmet>

      <Header />

      <main className="t-root bg-temple-ivory">
        <Hero />
        <AboutSection />
        <ProgramsSection />
        <ExploreSection />
        <QuoteBanner />
        <MediaUpdates />
        <Newsletter />
      </main>

      <Footer />
      <WatchLiveButton />
    </>
  );
};

export default Home;
