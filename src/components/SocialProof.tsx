import { Star } from "lucide-react";

const SocialProof = () => {
  const companies = [
    { name: "TechCorp", logo: "TC" },
    { name: "DataFlow", logo: "DF" },
    { name: "CloudSync", logo: "CS" },
    { name: "InnovateLab", logo: "IL" },
    { name: "ScaleOps", logo: "SO" },
    { name: "FutureBase", logo: "FB" }
  ];

  const testimonials = [
    {
      quote: "Sque transformed how we handle our data operations. The automation features saved us 40+ hours per week.",
      author: "Sarah Chen",
      role: "CTO at TechCorp",
      rating: 5
    },
    {
      quote: "The analytics dashboard gives us insights we never had before. Our revenue has increased by 35% since implementing Sque.",
      author: "Marcus Johnson",
      role: "CEO at DataFlow",
      rating: 5
    },
    {
      quote: "Best investment we've made for our business infrastructure. The ROI was evident within the first month.",
      author: "Emily Rodriguez",
      role: "Operations Director at CloudSync",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Logos */}
        <div className="text-center mb-16">
          <p className="text-muted-foreground mb-8 animate-fade-up">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {companies.map((company, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-16 h-16 bg-card rounded-lg border border-border/50 shadow-card hover:shadow-soft transition-all duration-300 hover:opacity-100 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="font-bold text-foreground text-lg">{company.logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12 animate-fade-up">
            What our customers say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border/50 shadow-card hover:shadow-soft transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;