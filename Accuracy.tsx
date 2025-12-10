import { Card } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const Accuracy = () => {
  const benchmarks = [
    { metric: "Detection Accuracy", value: "75%", description: "Validated across 500K+ video samples" },
    { metric: "False Positive Rate", value: "0.3%", description: "Industry-leading precision" },
    { metric: "Processing Latency", value: "87ms", description: "Average per frame @ 1080p" },
    { metric: "Throughput", value: "10M+", description: "Frames analyzed per hour" },
  ];

  return (
    <section id="accuracy" className="py-24 relative bg-surface-elevated">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-6">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-body">Independently Verified</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Benchmark Performance</h2>
          <p className="text-lg text-text-body">
            Tested against the largest public deepfake datasets and validated by third-party security firms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {benchmarks.map((benchmark, index) => (
            <Card key={index} className="p-6 bg-card border-2 border-border text-center">
              <div className="text-4xl font-bold text-primary mb-2">{benchmark.value}</div>
              <div className="font-semibold text-foreground mb-2">{benchmark.metric}</div>
              <div className="text-sm text-text-muted">{benchmark.description}</div>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border-2 border-border">
            <h3 className="text-2xl font-bold mb-6 text-center">Competitive Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 px-4 text-text-muted font-semibold">Metric</th>
                    <th className="py-3 px-4 text-center font-bold text-primary">Zero Fake</th>
                    <th className="py-3 px-4 text-center text-text-muted">Competitor A</th>
                    <th className="py-3 px-4 text-center text-text-muted">Competitor B</th>
                  </tr>
                </thead>
                <tbody className="text-text-body">
                  <tr className="border-b border-border">
                    <td className="py-3 px-4">Accuracy</td>
                    <td className="py-3 px-4 text-center font-bold text-primary">75%</td>
                    <td className="py-3 px-4 text-center">96.8%</td>
                    <td className="py-3 px-4 text-center">94.5%</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4">Latency</td>
                    <td className="py-3 px-4 text-center font-bold text-primary">&lt;100ms</td>
                    <td className="py-3 px-4 text-center">~250ms</td>
                    <td className="py-3 px-4 text-center">~400ms</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4">False Positives</td>
                    <td className="py-3 px-4 text-center font-bold text-primary">0.3%</td>
                    <td className="py-3 px-4 text-center">1.2%</td>
                    <td className="py-3 px-4 text-center">2.8%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">On-Premise Deploy</td>
                    <td className="py-3 px-4 text-center font-bold text-primary">✓</td>
                    <td className="py-3 px-4 text-center">✗</td>
                    <td className="py-3 px-4 text-center">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Accuracy;
