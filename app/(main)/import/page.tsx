'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Upload, Save, LayoutTemplate, Type } from 'lucide-react';
import { CertificateTemplate, TemplateElement, ElementType } from '@/types/certificate';

export default function ImportTemplatePage() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState('');
  const [elements, setElements] = useState<TemplateElement[]>([
    {
      id: 'recipient',
      type: 'text',
      position: { x: 50, y: 50 },
      size: { width: 400, height: 50 },
      isVariable: true,
      variableName: 'recipientName',
      properties: {
        content: '{{recipientName}}',
        fontSize: 40,
        fontFamily: 'serif',
        color: '#000000',
        textAlign: 'center',
        fontWeight: 'bold'
      }
    },
    {
      id: 'date',
      type: 'text',
      position: { x: 20, y: 80 },
      size: { width: 200, height: 30 },
      isVariable: true,
      variableName: 'date',
      properties: {
        content: '{{date}}',
        fontSize: 16,
        fontFamily: 'sans',
        color: '#000000',
        textAlign: 'left',
        fontWeight: 'normal'
      }
    },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!image || !templateName) {
      alert('Please upload an image and give your template a name');
      return;
    }

    const newTemplate: CertificateTemplate = {
      id: `custom-${Date.now()}`,
      name: templateName,
      description: 'Custom imported template',
      category: 'custom',
      thumbnail: image,
      isAIGenerated: false,
      isCustom: true,
      isPublic: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      config: {
        pageSize: 'Custom',
        orientation: 'landscape',
        customSize: { width: 800, height: 600 }, // Default, simplified
        background: { type: 'image', imageUrl: image },
        elements: elements
      }
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('custom-templates') || '[]');
    localStorage.setItem('custom-templates', JSON.stringify([...existing, newTemplate]));

    alert('Template saved!');
    router.push('/templates');
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Import Custom Template</h1>
          <p className="text-muted-foreground">Upload your own certificate design and define dynamic fields.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload & Settings */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Template Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block text-foreground">Template Name</label>
                  <Input
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    placeholder="My Custom Certificate"
                    className="bg-background border-input text-foreground"
                  />
                </div>

                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-accent/50 transition-colors">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="template-upload"
                  />
                  <label htmlFor="template-upload" className="cursor-pointer flex flex-col items-center">
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <span className="text-sm font-medium text-foreground">Click to upload background</span>
                    <span className="text-xs text-muted-foreground">JPG or PNG (Landscape recommended)</span>
                  </label>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Dynamic Elements</CardTitle>
                <CardDescription className="text-muted-foreground">We've added standard fields. You can adjust them later.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-muted rounded border border-border">
                    <Type className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-foreground">Recipient Name ({"{{recipientName}}"})</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-muted rounded border border-border">
                    <Type className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-foreground">Date ({"{{date}}"})</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleSave} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              Save Template
            </Button>
          </div>

          {/* Preview */}
          <div>
            <Card className="sticky top-24 bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border border-border">
                  {image ? (
                    <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <LayoutTemplate className="w-12 h-12" />
                    </div>
                  )}

                  {/* Overlay Fields (Simplified Visuals) */}
                  {image && (
                    <>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-serif text-black font-bold">
                        [Recipient Name]
                      </div>
                      <div className="absolute bottom-10 left-10 text-sm font-sans text-black">
                        [Date]
                      </div>
                    </>
                  )}
                </div>
                <p className="mt-4 text-xs text-muted-foreground text-center">
                  * Fields are centered by default for this MVP. Advanced positioning coming soon.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
