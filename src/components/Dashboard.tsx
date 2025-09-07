import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      label: "Revenue",
      value: "$2,847,392",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-green-500"
    },
    {
      label: "Active Users",
      value: "24,847",
      change: "+8.2%", 
      icon: Users,
      color: "text-blue-500"
    },
    {
      label: "Conversion Rate",
      value: "3.24%",
      change: "+0.4%",
      icon: TrendingUp,
      color: "text-purple-500"
    },
    {
      label: "Performance",
      value: "98.9%",
      change: "+0.1%",
      icon: Activity,
      color: "text-orange-500"
    }
  ];

  return (
    <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-foreground">Analytics Dashboard</h3>
          <p className="text-muted-foreground">Real-time business insights</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-muted-foreground">Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-muted/30 rounded-lg p-4 border border-border/30">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs text-green-600 font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Chart Area */}
      <div className="bg-muted/20 rounded-lg p-4 border border-border/30">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Revenue Trends</h4>
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span className="text-xs text-muted-foreground">This month</span>
          </div>
        </div>
        
        {/* Simple Chart Visualization */}
        <div className="h-32 flex items-end justify-between gap-2">
          {[40, 65, 45, 80, 60, 95, 75, 88, 70, 92, 85, 100].map((height, index) => (
            <div
              key={index}
              className="bg-primary/20 rounded-t flex-1 transition-all duration-500 hover:bg-primary/40"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;