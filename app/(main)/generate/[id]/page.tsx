'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { defaultTemplates } from '@/data/templates';
import { CertificateTemplate } from '@/types/certificate';
import { generateCertificatePDF, downloadPDF } from '@/lib/pdf/generator';
import { useSession } from '@/lib/auth-client';
import { Save, Check, AlertCircle } from 'lucide-react';

export default function GenerateCertificatePage() {
  const params = useParams();
  const templateId = params.id as string;

  const [template, setTemplate] = useState<CertificateTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({
    recipientName: '',
    courseName: 'Excellence in Achievement',
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    instructorName: 'John Doe',
  });
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { data: session } = useSession();

  const handleSave = async () => {
    if (!template || !session) return;

    setSaving(true);
    setSaveStatus('idle');
    try {
      const response = await fetch('/api/certificates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId: template.id,
          recipientName: formData.recipientName,
          courseName: formData.courseName,
          instructorName: formData.instructorName,
          date: formData.date,
          config: null,
        }),
      });

      if (!response.ok) throw new Error('Failed to save');

      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      console.error('Failed to save certificate:', error);
      setSaveStatus('error');
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    // Load template
    if (templateId === 'ai-generated') {
      const aiTemplate = localStorage.getItem('ai-generated-template');
      if (aiTemplate) {
        setTemplate(JSON.parse(aiTemplate));
      }
    } else {
      const foundTemplate = defaultTemplates.find(t => t.id === templateId);
      if (foundTemplate) {
        setTemplate(foundTemplate);
      }
    }
  }, [templateId]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!template) return;

    if (!formData.recipientName.trim()) {
      alert('Please enter recipient name');
      return;
    }

    setGenerating(true);
    try {
      const pdfBytes = await generateCertificatePDF({
        template,
        data: formData,
      });

      downloadPDF(pdfBytes, `certificate-${formData.recipientName.replace(/\s+/g, '-')}.pdf`);
    } catch (error) {
      console.error('PDF generation error:', error);
      alert('Failed to generate certificate. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  if (!template) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-6xl mb-4">📜</div>
          <p className="text-xl text-gray-600">Loading template...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 text-foreground py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2 tracking-tight">{template.name}</h1>
          <p className="text-xl text-muted-foreground">{template.description}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div>
            <Card className="sticky top-24 bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[1.41/1] bg-muted rounded-lg flex items-center justify-center relative overflow-hidden border border-border">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50" />
                  <div className="relative z-10 text-center p-8 w-full">
                    <div className="text-6xl mb-4">📜</div>
                    <h3 className="text-3xl font-bold mb-2 text-foreground">{template.name}</h3>
                    <p className="text-xl text-foreground mb-4 font-medium">{formData.recipientName || 'Recipient Name'}</p>
                    <p className="text-muted-foreground">{formData.courseName}</p>
                    <p className="text-muted-foreground mt-4">{formData.date}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-center">
                  This is a simplified preview. The actual PDF will have full design details.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div>
            <Card className="mb-6 bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Certificate Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Recipient Name *</label>
                  <Input
                    value={formData.recipientName}
                    onChange={(e) => handleInputChange('recipientName', e.target.value)}
                    placeholder="Enter recipient name"
                    className="bg-background border-input text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Course/Achievement Name</label>
                  <Input
                    value={formData.courseName}
                    onChange={(e) => handleInputChange('courseName', e.target.value)}
                    placeholder="Enter course or achievement name"
                    className="bg-background border-input text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Date</label>
                  <Input
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    placeholder="Select or enter date"
                    className="bg-background border-input text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Instructor/Issuer Name</label>
                  <Input
                    value={formData.instructorName}
                    onChange={(e) => handleInputChange('instructorName', e.target.value)}
                    placeholder="Enter instructor or issuer name"
                    className="bg-background border-input text-foreground"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button
                  onClick={handleGenerate}
                  disabled={generating}
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {generating ? 'Generating PDF...' : '📥 Download Certificate PDF'}
                </Button>

                {session && (
                  <Button
                    onClick={handleSave}
                    disabled={saving || saveStatus === 'success'}
                    variant="outline"
                    className="w-full border-primary/20 hover:bg-primary/5 gap-2"
                  >
                    {saving ? (
                      'Saving...'
                    ) : saveStatus === 'success' ? (
                      <>
                        <Check className="w-4 h-4 text-green-500" />
                        Saved to Dashboard
                      </>
                    ) : saveStatus === 'error' ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-destructive" />
                        Failed to Save
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save to Dashboard
                      </>
                    )}
                  </Button>
                )}
              </CardFooter>
            </Card>

            {/* Batch Generation Info */}
            <Card className="bg-primary/5 border border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">💡 Pro Tip: Batch Generation</h3>
                <p className="text-muted-foreground text-sm">
                  Need to generate multiple certificates? Consider preparing a CSV file with recipient information
                  for <a href="/generate/bulk" className="text-primary hover:underline">bulk generation</a>.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
