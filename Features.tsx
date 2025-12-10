import { Shield, Zap, Lock, LineChart, Cloud, Code } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "75% Accuracy",
      description: "Industry-leading detection rates with continuous model updates and adversarial training.",
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description: "Sub-100ms latency for live video streams with GPU-accelerated inference.",
    },
    {
      icon: Lock,
      title: "Privacy-First",
      description: "On-premise deployment options, zero data retention, and GDPR-compliant processing.",
    },
    {
      icon: LineChart,
      title: "Detailed Analytics",
      description: "Frame-by-frame confidence scores, artifact heatmaps, and comprehensive audit logs.",
    },
    {
      icon: Cloud,
      title: "Scalable Infrastructure",
      description: "Cloud or on-premise deployment with auto-scaling to handle millions of concurrent streams.",
    },
    {
      icon: Code,
      title: "Developer-Friendly API",
      description: "RESTful API, WebSocket streams, and SDKs for Python, JavaScript, and Go.",
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Enterprise-Grade Features</h2>
          <p className="text-lg text-text-body">
            Built for security teams, broadcasters, and platforms that demand the highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-xl bg-card border border-border hover:border-primary hover:shadow-elevated transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-surface-elevated flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-text-body">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
