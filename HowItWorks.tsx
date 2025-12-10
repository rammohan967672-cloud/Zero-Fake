import { Camera, Cpu, CheckCircle2 } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Camera,
      title: "Capture Video Stream",
      description: "Ingest live video from any source: webcams, RTMP streams, broadcast feeds, or video conferencing platforms.",
    },
    {
      icon: Cpu,
      title: "AI Analysis",
      description: "Our neural network analyzes facial artifacts, temporal inconsistencies, and deepfake signatures in real-time.",
    },
    {
      icon: CheckCircle2,
      title: "Instant Verification",
      description: "Receive confidence scores, artifact heatmaps, and actionable alerts within 100ms for immediate decision-making.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
          <p className="text-lg text-text-body">
            Three-step verification pipeline that processes video streams in real-time with military-grade accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
              )}
              
              <div className="relative p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 h-full">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-lg bg-surface-elevated flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-text-body">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
