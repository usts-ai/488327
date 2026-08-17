import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import ExperienceGrid from '../components/ExperienceGrid';
import HowItWorks from '../components/HowItWorks';
import FeaturedBanner from '../components/FeaturedBanner';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Stats />
        <ExperienceGrid />
        <HowItWorks />
        <FeaturedBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
