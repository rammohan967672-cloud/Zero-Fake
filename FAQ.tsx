import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How accurate is the deepfake detection?",
      answer: "Our system achieves 75% accuracy across diverse deepfake datasets, with continuous updates to detect emerging generation techniques. We maintain a false positive rate of just 0.3%.",
    },
    {
      question: "What is the processing latency?",
      answer: "Average processing time is under 100ms per frame at 1080p resolution. For real-time streams, this translates to near-instant detection with minimal buffering.",
    },
    {
      question: "Can I deploy on-premise for data privacy?",
      answer: "Yes, Enterprise plans include on-premise deployment options. You maintain full control over your video data, with no external transmission required. We support air-gapped environments.",
    },
    {
      question: "Which video formats and protocols are supported?",
      answer: "We support MP4, WebM, MOV, AVI formats, as well as RTMP, HLS, and WebRTC streaming protocols. Integration with platforms like Zoom, Teams, and YouTube Live is available via our SDK.",
    },
    {
      question: "How do you handle false positives?",
      answer: "Our system provides confidence scores (0-100%) rather than binary classifications. You can set custom thresholds and receive detailed artifact analysis to make informed decisions.",
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes, all plans include a 14-day free trial with full feature access. No credit card required to start. You can test up to 1,000 API calls during the trial period.",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-text-body">
              Everything you need to know about Zero Fake deepfake detection.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 bg-card"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-body">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center">
            <p className="text-text-body mb-4">Still have questions?</p>
            <a 
              href="#" 
              className="text-primary hover:underline font-semibold"
            >
              Contact our technical team →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
