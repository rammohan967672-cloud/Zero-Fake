import { Code2, Database, Wifi, Globe } from "lucide-react";

const Integrations = () => {
  const integrations = [
    {
      icon: Code2,
      title: "RESTful API",
      description: "Simple HTTP endpoints for video upload and analysis with webhook support.",
    },
    {
      icon: Wifi,
      title: "WebSocket Streaming",
      description: "Real-time bidirectional communication for live video feeds.",
    },
    {
      icon: Database,
      title: "RTMP/HLS Support",
      description: "Direct integration with broadcast protocols and streaming platforms.",
    },
    {
      icon: Globe,
      title: "Platform SDKs",
      description: "Native SDKs for Python, JavaScript, Go, and more coming soon.",
    },
  ];

  const platforms = [
    "Zoom", "Teams", "YouTube Live", "Twitch", "OBS Studio", "FFmpeg",
    "AWS Media Services", "Azure Media", "Cloudflare Stream", "Vimeo",
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Seamless Integrations</h2>
          <p className="text-lg text-text-body">
            Drop-in integration with your existing video infrastructure and workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          {integrations.map((integration, index) => (
            <div 
              key={index} 
              className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-surface-elevated flex items-center justify-center mx-auto mb-4">
                <integration.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">{integration.title}</h3>
              <p className="text-sm text-text-body">{integration.description}</p>
            </div>
          ))}
        </div>

        {/* Supported Platforms */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Supported Platforms & Services</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((platform, index) => (
              <div 
                key={index} 
                className="px-6 py-3 rounded-lg bg-card border border-border text-text-body hover:border-primary hover:text-foreground transition-all duration-200"
              >
                {platform}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
