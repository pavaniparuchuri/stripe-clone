import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Diagonal Gradient Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 hero-gradient-animated"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%, 0 80%)'
          }}
        />
        <div className="absolute inset-0 bg-background" 
          style={{
            clipPath: 'polygon(50% 100%, 100% 0, 100% 100%)'
          }}
        />
      </div>
      
      {/* Background Pattern on Gradient Area */}
      <div 
        className="absolute inset-0 opacity-30" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} 
      />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Announcement Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-up">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Sessions 2025 · Watch on demand
              </span>
              <ArrowRight className="w-4 h-4 text-white/70" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight animate-fade-up">
              Financial
              <br />
              infrastructure
              <br />
              <span className="text-red-900">
                to grow your
              </span>
              <br />
              <span className="text-red-900">
                revenue
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-black/80 max-w-lg mb-12 leading-relaxed animate-fade-up">
              Join the millions of companies that use Stripe to accept payments online and in person, embed financial services, power custom revenue models, and build a more profitable business.
            </p>

            {/* Email Input and CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-up">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Button variant="glass" size="lg" className="sm:w-auto">
                Start now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Contact Sales Link */}
            <div className="animate-fade-up">
              <a href="#" className="text-white/80 hover:text-white text-sm underline underline-offset-4 transition-smooth">
                Or, contact sales to build a custom package for your business
              </a>
            </div>
          </div>

          {/* Right Content - Dashboard/Interface Mockups */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main Payment Interface Card */}
              <div className="absolute top-0 right-12 w-80 h-96 bg-white rounded-2xl shadow-2xl p-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">🚀</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Rocket Rides</div>
                    <div className="text-sm text-gray-500">$19 per month</div>
                  </div>
                </div>
                
                {/* Apple Pay Button */}
                <div className="w-full h-12 bg-black rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-medium">🍎 Pay</span>
                </div>
                
                <div className="text-center text-gray-500 text-sm mb-4">Or pay with card</div>
                
                {/* Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <div className="h-10 bg-gray-50 rounded border"></div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card information</label>
                    <div className="h-10 bg-gray-50 rounded border flex items-center justify-end px-3">
                      <div className="flex gap-1">
                        <div className="w-6 h-4 bg-blue-500 rounded-sm"></div>
                        <div className="w-6 h-4 bg-red-500 rounded-sm"></div>
                        <div className="w-6 h-4 bg-yellow-500 rounded-sm"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="h-10 bg-gray-50 rounded border"></div>
                      <div className="h-10 bg-gray-50 rounded border"></div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country or region</label>
                    <div className="h-10 bg-gray-50 rounded border"></div>
                  </div>
                  <div>
                    <div className="h-10 bg-gray-50 rounded border"></div>
                  </div>
                </div>
                
                {/* Pay Button */}
                <button className="w-full h-12 bg-indigo-600 text-white font-medium rounded-lg mt-6">
                  Pay
                </button>
              </div>

              {/* Analytics Dashboard Card */}
              <div className="absolute top-24 left-4 w-72 h-64 bg-white rounded-xl shadow-xl p-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Today</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>🔍</span>
                    <span>Search</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Net volume</div>
                    <div className="text-xl font-bold text-gray-900">$3,528,198.72</div>
                    <div className="text-xs text-gray-400">2:00 PM</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Yesterday</div>
                    <div className="text-xl font-bold text-gray-600">$2,931,556.34</div>
                    <div className="text-xs text-gray-400">Now, 2:00 PM</div>
                  </div>
                </div>
                
                {/* Chart Area */}
                <div className="mt-4 h-20 relative">
                  <svg className="w-full h-full" viewBox="0 0 280 80">
                    <path
                      d="M0,60 Q70,40 140,45 T280,35"
                      stroke="#6366f1"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M0,70 Q70,55 140,58 T280,50"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>
                
                <div className="mt-2 flex justify-between text-xs text-gray-400">
                  <span>Apr 20</span>
                  <span>Today</span>
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-500">Net volume from sales</div>
                      <div className="text-lg font-bold text-gray-900">$39,274.29</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-green-600">+32.8%</div>
                      <div className="text-sm text-gray-500">New</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;