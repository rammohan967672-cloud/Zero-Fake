import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$299",
      period: "/month",
      description: "For small teams and proof-of-concept projects",
      features: [
        "10,000 API calls/month",
        "5 concurrent streams",
        "Email support",
        "75% accuracy",
        "Dashboard access",
        "Basic analytics",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$999",
      period: "/month",
      description: "For growing platforms and broadcast teams",
      features: [
        "100,000 API calls/month",
        "25 concurrent streams",
        "Priority support",
        "75% accuracy",
        "Advanced analytics",
        "Custom webhooks",
        "SLA: 99.9% uptime",
        "Dedicated account manager",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large-scale deployments and compliance",
      features: [
        "Unlimited API calls",
        "Unlimited streams",
        "24/7 phone support",
        "75% accuracy",
        "On-premise deployment",
        "Custom model training",
        "SLA: 99.99% uptime",
        "Legal & compliance support",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative bg-surface-elevated">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Transparent Pricing</h2>
          <p className="text-lg text-text-body">
            Choose the plan that fits your scale. All plans include our full detection accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 ${
                plan.highlighted 
                  ? "border-2 border-primary shadow-glow scale-105" 
                  : "border border-border"
              } relative`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-bold rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-text-muted mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-text-muted pb-2">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-text-body text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.highlighted ? "default" : "outline"} 
                size="lg" 
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-16 text-center">
          <p className="text-text-body mb-4">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
          <p className="text-sm text-text-muted">
            Need volume pricing or custom deployment? 
            <a href="#" className="text-primary hover:underline ml-1">Contact our sales team</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
