import LandingNavbar from '@/components/LandingNavbar';
import HeroSection from '@/components/HeroSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import FeaturesSection from '@/components/FeaturesSection';
import LandingFooter from '@/components/LandingFooter';

export default function Home() {
    return (
        <div className="min-h-screen bg-[#0D0D0D] text-zinc-100 [color-scheme:dark] selection:bg-emerald-500/25 selection:text-emerald-200">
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
