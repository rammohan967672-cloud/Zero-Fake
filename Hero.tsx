import { Button } from "@/components/ui/button";
import { PlayCircle, Shield, Zap } from "lucide-react";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Gradient Glow Background */}
      <div className="absolute inset-0 bg-gradient-glow opacity-50"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-body">Trusted by 500+ Organizations</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Detect Deepfakes in
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Real-Time Video
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-text-body mb-12 max-w-3xl mx-auto">
            Military-grade deepfake detection with 75% accuracy and sub-100ms latency. 
            Protect your broadcasts, platforms, and enterprise communications.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button variant="default" size="lg" className="w-full sm:w-auto">
              <PlayCircle className="w-5 h-5" />
              Try Live Demo
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Request Enterprise Trial
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="text-4xl font-bold text-primary mb-2">75%</div>
              <div className="text-sm text-text-muted">Detection Accuracy</div>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="text-4xl font-bold text-secondary mb-2">&lt;100ms</div>
              <div className="text-sm text-text-muted">Processing Latency</div>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <div className="flex items-center justify-center gap-2 text-4xl font-bold text-foreground mb-2">
                <Zap className="w-8 h-8 text-primary" />
                24/7
              </div>
              <div className="text-sm text-text-muted">Real-Time Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;