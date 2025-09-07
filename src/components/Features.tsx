import { BarChart3, Zap, Shield, Globe, Cpu, Users } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Get deep insights into your business performance with real-time analytics and customizable dashboards.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Automate repetitive tasks and streamline your operations with intelligent workflow automation.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with end-to-end encryption, compliance monitoring, and advanced threat protection.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Globe,
      title: "Global Scale",
      description: "Built for global businesses with multi-region deployment and 99.99% uptime guarantee.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Cpu,
      title: "AI-Powered Insights",
      description: "Leverage machine learning to predict trends, optimize processes, and make data-driven decisions.",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Seamless collaboration tools with real-time sync, role-based access, and integrated communication.",
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 animate-fade-up">
            Everything you need to
            <span className="gradient-text"> scale your business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up">
            Sque provides a comprehensive suite of tools designed to help modern businesses 
            operate more efficiently and grow faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-2xl border border-border/50 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-2 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:gradient-text transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;