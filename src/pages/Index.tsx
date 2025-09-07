import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import Dashboard from "@/components/Dashboard";
import Features from "@/components/Features";
import SocialProof from "@/components/SocialProof";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        
        {/* Dashboard Preview Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 animate-fade-up">
                See your business
                <span className="gradient-text"> at a glance</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up">
                Get real-time insights into your business performance with our intuitive dashboard. 
                Monitor key metrics, track trends, and make data-driven decisions.
              </p>
            </div>
            <div className="animate-fade-up">
              <Dashboard />
            </div>
          </div>
        </section>
        
        <Features />
        <SocialProof />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
