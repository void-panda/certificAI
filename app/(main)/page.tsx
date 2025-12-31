
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, FileSpreadsheet, Upload, Check, Zap, Shield, Users, HelpCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative">
      {/* Background Pattern - Local to page, overlays global slightly if needed or blends */}
      {/* (Global background handles the glowing orbs) */}

      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center z-10">
        <div className="animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>AI-Powered Certificate Platform</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            Professional Certificates<br />
            <span className="text-primary">Generated at Scale</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Streamline your credentialing process. Generate thousands of professional certificates
            from CSV data, or design custom templates with AI assistance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/generate/bulk">
              <Button size="lg" className="min-w-[200px] bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 px-8 border-0 shadow-lg shadow-primary/20">
                Start Bulk Generation
              </Button>
            </Link>
            <Link href="/templates">
              <Button size="lg" variant="outline" className="min-w-[200px] rounded-full h-12 px-8 border-border text-foreground hover:bg-accent hover:text-accent-foreground backdrop-blur-sm">
                Browse Templates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 lg:max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Everything You Need</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Powering universities, corporations, and event organizers with next-gen certification tools.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<FileSpreadsheet className="w-6 h-6 text-primary" />}
            title="Bulk Generation"
            description="Upload CSV or Excel files to generate thousands of unique certificates in one go. Perfect for events and courses."
          />
          <FeatureCard
            icon={<Sparkles className="w-6 h-6 text-purple-500" />}
            title="AI Designer"
            description="Describe your ideal certificate and let our AI create a professional, print-ready vector design instantly."
          />
          <FeatureCard
            icon={<Upload className="w-6 h-6 text-green-500" />}
            title="Custom Import"
            description="Upload your own organization's template designs and map dynamic fields with ease."
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-yellow-500" />}
            title="Instant Preview"
            description="See exactly what your certificates will look like before generating the entire batch."
          />
           <FeatureCard
            icon={<Shield className="w-6 h-6 text-cyan-500" />}
            title="Secure Storage"
            description="Login to save your templates and generation history securely in the cloud."
          />
           <FeatureCard
            icon={<Users className="w-6 h-6 text-pink-500" />}
            title="Team Collaboration"
            description="Share templates across your organization and manage access rights."
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary/10 border-y border-border backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Trusted by Professionals</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              quote="This tool saved our event team hours of manual work. The CSV import feature is a lifesaver!"
              author="Sarah Jenkins"
              role="Event Director, TechConf 2024"
            />
            <TestimonialCard
              quote="The AI designs are surprisingly good. I use it for all my workshop completion certificates now."
              author="David Chen"
              role="Lead Instructor, CodeCamp"
            />
             <TestimonialCard
              quote="Finally, a certificate generator that doesn't look like it was built in 1999. Beautiful UI."
              author="Elena Rodriguez"
              role="HR Manager, StartUp Inc"
            />
          </div>
        </div>
      </section>

       {/* FAQ Section */}
       <section className="py-24 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <FaqItem
            question="Is CertAI free to use?"
            answer="Yes, our basic plan allows you to generate unlimited certificates using our public templates. Premium features include cloud storage."
          />
          <FaqItem
            question="What file formats do you support for custom templates?"
            answer="We currently support PNG and JPG images in high resolution. PDF support is coming soon."
          />
          <FaqItem
            question="Can I customize fonts?"
            answer="Absolutely. Our AI templates come with professional font pairings, and custom imports preserve your brand's typography."
          />
        </div>
      </section>


      {/* Stats/Trust */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">Trusted by efficient teams</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Stat number="10k+" label="Certificates Generated" />
            <Stat number="99%" label="Time Saved" />
            <Stat number="100%" label="Customizable" />
            <Stat number="SVG/PDF" label="High Quality Export" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 blur-3xl z-0" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Streamline Your Workflow?</h2>
          <p className="text-xl text-muted-foreground mb-8">Join thousands of users generating professional certificates in minutes.</p>
          <Link href="/generate/bulk">
             <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-14 px-10 text-lg font-bold shadow-lg">
               Get Started for Free
             </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card/50 p-8 rounded-2xl border border-border shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all group backdrop-blur-sm">
      <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-border">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="mb-4 text-muted-foreground italic">"{quote}"</div>
        <div>
          <div className="font-semibold text-foreground">{author}</div>
          <div className="text-xs text-muted-foreground">{role}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-card/30 border border-border rounded-lg p-6 hover:bg-card/50 transition-colors">
      <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-muted-foreground" />
        {question}
      </h3>
      <p className="text-muted-foreground pl-7">{answer}</p>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">{number}</div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
}
