'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateTemplate } from '@/lib/ai/service';

export default function AIGeneratePage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('general');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please describe the certificate you want to create');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const templateConfig = await generateTemplate({ prompt, category });

      // Store template in localStorage for the next page
      localStorage.setItem('ai-generated-template', JSON.stringify({
        id: `ai-${Date.now()}`,
        name: `AI Generated: ${prompt.substring(0, 30)}...`,
        description: `Generated from: "${prompt}"`,
        category,
        thumbnail: '',
        isAIGenerated: true,
        isCustom: false,
        isPublic: false,
        config: templateConfig,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));

      // Redirect to generation page
      router.push('/generate/ai-generated');
    } catch (err: any) {
      console.error('AI Generation error:', err);
      setError(err.message || 'Failed to generate template. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const examplePrompts = [
    'Modern tech workshop completion certificate with blue gradient',
    'Elegant academic achievement certificate with gold accents',
    'Professional corporate training certificate in navy and white',
    'Colorful children\'s participation award with fun elements',
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 text-foreground py-16 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">✨ AI Template Generator</h1>
          <p className="text-xl text-muted-foreground">
            Describe your ideal certificate and let AI design it for you
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="mb-8 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-2xl text-foreground">Describe Your Certificate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Category
              </label>
              <div className="flex flex-wrap gap-3">
                {['general', 'professional', 'academic', 'workshop', 'appreciation'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                      category === cat
                        ? 'bg-primary text-primary-foreground border-primary shadow-md'
                        : 'bg-background text-muted-foreground border-border hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt Input */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                What kind of certificate do you want to create?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., 'Professional certificate for software development course completion with modern design, blue and purple gradient background, and elegant typography'"
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-input transition-all resize-none text-foreground placeholder:text-muted-foreground"
                rows={5}
              />
              {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={loading}
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? 'Generating with AI...' : '✨ Generate Certificate Template'}
            </Button>
          </CardContent>
        </Card>

        {/* Example Prompts */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Need Inspiration?</CardTitle>
            <CardDescription className="text-muted-foreground">Try one of these example prompts:</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {examplePrompts.map((example, index) => (
              <button
                key={index}
                onClick={() => setPrompt(example)}
                className="w-full text-left p-4 bg-muted/50 hover:bg-muted rounded-lg transition-colors border border-transparent hover:border-primary/20"
              >
                <span className="text-muted-foreground hover:text-foreground transition-colors">{example}</span>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Tips */}
        <div className="mt-8 bg-blue-500/10 border border-blue-500/20 rounded-lg p-6">
          <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">💡 Tips for Better Results:</h3>
          <ul className="text-blue-500/80 dark:text-blue-300/80 space-y-1 text-sm">
            <li>• Be specific about colors, styles, and design elements</li>
            <li>• Mention the purpose and audience of the certificate</li>
            <li>• Describe the mood (professional, elegant, modern, fun, etc.)</li>
            <li>• Include any specific elements you want (borders, badges, signatures, etc.)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
