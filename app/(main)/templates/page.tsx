'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { defaultTemplates } from '@/data/templates';

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'professional', 'academic', 'workshop'];

  const filteredTemplates = selectedCategory === 'all'
    ? defaultTemplates
    : defaultTemplates.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 text-foreground py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Certificate Templates</h1>
          <p className="text-xl text-muted-foreground">
            Choose from our professionally designed templates
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="flex gap-3 mb-8 flex-wrap justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all border ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground border-primary shadow-md'
                  : 'bg-background text-muted-foreground border-border hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* AI Generation CTA */}
        <Card className="mb-12 bg-gradient-to-r from-primary/10 to-blue-500/10 border-primary/20 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">✨ Can't find what you're looking for?</h3>
                <p className="text-muted-foreground">
                  Use AI to generate a custom template based on your description
                </p>
              </div>
              <Link href="/generate/ai">
                <Button variant="default" size="lg" className="bg-primary text-primary-foreground">
                  Generate with AI
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map(template => (
            <Card key={template.id} className="overflow-hidden bg-card border-border hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 group">
              {/* Template Preview */}
              <div className="h-64 bg-muted relative overflow-hidden">
                <Image
                  src={template.thumbnail}
                  alt={template.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Template Info */}
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2.5 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                    {template.category}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                     {template.config.orientation}
                  </span>
                </div>
                <CardTitle className="text-foreground">{template.name}</CardTitle>
                <CardDescription className="text-muted-foreground line-clamp-2">{template.description}</CardDescription>
              </CardHeader>

              <CardFooter>
                <Link href={`/generate/${template.id}`} className="w-full">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Use This Template</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Custom Import Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-card border-border">
            <CardHeader>
              <CardTitle className="text-3xl text-foreground">Have Your Own Design?</CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Import your custom certificate template (PDF, PNG, or JPG) and make it dynamic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/import">
                <Button variant="outline" size="lg" className="border-primary/50 text-foreground hover:bg-primary/5">
                  Import Custom Template
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
