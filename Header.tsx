import { Button } from "@/components/ui/button";
import logo from "@/assets/zero-fake-logo.jpg";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={logo} 
              alt="Zero Fake — Real-time Deepfake Detection" 
              className="h-28 w-auto"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="text-text-body hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#demo" className="text-text-body hover:text-foreground transition-colors">
              Live Demo
            </a>
            <a href="#features" className="text-text-body hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#accuracy" className="text-text-body hover:text-foreground transition-colors">
              Accuracy
            </a>
            <a href="#pricing" className="text-text-body hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="default" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button variant="default" size="default">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
