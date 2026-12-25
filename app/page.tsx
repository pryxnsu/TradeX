import LandingNavbar from '@/components/LandingNavbar';
import HeroSection from '@/components/HeroSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import FeaturesSection from '@/components/FeaturesSection';
import LandingFooter from '@/components/LandingFooter';

export default function Home() {
    return (
        <div className="min-h-screen bg-[#08090A] text-[#F7F8F8] [color-scheme:dark] selection:bg-white/20 selection:text-white">
            <LandingNavbar />
            <main id="main-content" tabIndex={-1} className="outline-none">
                <HeroSection />
                <ArchitectureSection />
                <FeaturesSection />
            </main>
            <LandingFooter />
        </div>
    );
}
