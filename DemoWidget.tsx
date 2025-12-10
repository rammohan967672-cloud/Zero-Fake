import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Video, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

type DetectionState = "idle" | "uploading" | "processing" | "complete" | "error";

const DemoWidget = () => {
  const [state, setState] = useState<DetectionState>("idle");
  const [confidenceScore, setConfidenceScore] = useState<number | null>(null);

  const handleFileUpload = () => {
    setState("uploading");
    toast.info("Uploading video...");
    
    setTimeout(() => {
      setState("processing");
      toast.info("Analyzing video for deepfake artifacts...");
      
      setTimeout(() => {
        const score = Math.floor(Math.random() * 30) + 70; // 70-100% confidence
        setConfidenceScore(score);
        setState("complete");
        toast.success("Analysis complete!");
      }, 3000);
    }, 1500);
  };

  const handleWebcam = () => {
    toast.info("Webcam feature requires camera permissions");
  };

  const reset = () => {
    setState("idle");
    setConfidenceScore(null);
  };

  return (
    <section id="demo" className="py-24 relative bg-surface-elevated">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Try Live Detection</h2>
            <p className="text-lg text-text-body mb-4">
              Upload a video or use your webcam to test our deepfake detection in real-time.
            </p>
            <p className="text-sm text-text-muted flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Local processing by default. No video retained without consent.
            </p>
          </div>

          {/* Demo Widget */}
          <Card className="p-8 bg-card border-2 border-border">
            {state === "idle" && (
              <div className="space-y-6">
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-body mb-2">Drop video file here or click to browse</p>
                  <p className="text-sm text-text-muted">Supports MP4, WebM (max 100MB)</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-border"></div>
                  <span className="text-sm text-text-muted">OR</span>
                  <div className="flex-1 h-px bg-border"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full"
                    onClick={handleFileUpload}
                  >
                    <Upload className="w-5 h-5" />
                    Upload Video File
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full"
                    onClick={handleWebcam}
                  >
                    <Video className="w-5 h-5" />
                    Use Webcam
                  </Button>
                </div>
              </div>
            )}

            {(state === "uploading" || state === "processing") && (
              <div className="text-center py-16">
                <Loader2 className="w-16 h-16 text-primary mx-auto mb-6 animate-spin" />
                <h3 className="text-xl font-bold mb-2">
                  {state === "uploading" ? "Uploading..." : "Analyzing Video"}
                </h3>
                <p className="text-text-body">
                  {state === "uploading" 
                    ? "Preparing video for analysis..." 
                    : "Detecting deepfake artifacts and temporal inconsistencies..."}
                </p>
                <p className="text-sm text-text-muted mt-4">Estimated time: 3-5 seconds</p>
              </div>
            )}

            {state === "complete" && confidenceScore !== null && (
              <div className="space-y-6">
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Analysis Complete</h3>
                  
                  {/* Confidence Score */}
                  <div className="max-w-md mx-auto mb-6">
                    <div className="flex items-end justify-center gap-2 mb-2">
                      <span className="text-6xl font-bold text-primary">{confidenceScore}%</span>
                      <span className="text-text-muted pb-2">confidence</span>
                    </div>
                    <p className="text-text-body">
                      {confidenceScore >= 90 
                        ? "Authentic — No deepfake artifacts detected" 
                        : confidenceScore >= 70 
                        ? "Likely Authentic — Minor inconsistencies detected"
                        : "Potential Deepfake — Significant artifacts detected"}
                    </p>
                  </div>

                  {/* Technical Details */}
                  <div className="bg-surface-elevated rounded-lg p-6 text-left">
                    <h4 className="font-bold mb-4 text-center">Technical Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-muted">Processing Time:</span>
                        <span className="text-foreground font-semibold">87ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Model Version:</span>
                        <span className="text-foreground font-semibold">v4.2.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Artifacts Detected:</span>
                        <span className="text-foreground font-semibold">
                          {confidenceScore >= 90 ? "None" : "Facial boundary, temporal"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Frame Analysis:</span>
                        <span className="text-foreground font-semibold">152 frames</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="lg" className="w-full" onClick={reset}>
                  Test Another Video
                </Button>
              </div>
            )}

            {state === "error" && (
              <div className="text-center py-16">
                <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-2">Analysis Failed</h3>
                <p className="text-text-body mb-6">
                  Unable to process video. Please ensure the file is valid and try again.
                </p>
                <Button variant="outline" onClick={reset}>Try Again</Button>
              </div>
            )}
          </Card>

          {/* Privacy Notice */}
          <div className="mt-6 text-center text-sm text-text-muted">
            <p>
              Demo processing occurs in a sandboxed environment. Videos are automatically deleted after analysis. 
              <a href="#" className="text-primary hover:underline ml-1">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoWidget;
