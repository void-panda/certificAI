'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Upload, FileDown, AlertCircle, FileSpreadsheet, Check } from 'lucide-react';
import Papa from 'papaparse';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { defaultTemplates } from '@/data/templates';
import { generateCertificatePDF } from '@/lib/pdf/generator';

export default function BulkGeneratePage() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loadingTemplates, setLoadingTemplates] = useState(true);
  const [allTemplates, setAllTemplates] = useState(defaultTemplates);
  const [selectedTemplateId, setSelectedTemplateId] = useState(defaultTemplates[0].id);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  // Load custom templates on mount
  useState(() => {
    if (typeof window !== 'undefined') {
      const custom = JSON.parse(localStorage.getItem('custom-templates') || '[]');
      const ai = localStorage.getItem('ai-generated-template');
      let combined = [...defaultTemplates, ...custom];
      if (ai) combined.push(JSON.parse(ai));
      setAllTemplates(combined);
      setLoadingTemplates(false);
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          setData(results.data);
          setColumns(results.meta.fields || []);
        },
      });
    }
  };

  const handleGenerateValues = async () => {
    if (!data.length) return;
    setGenerating(true);
    setProgress(0);

    const zip = new JSZip();
    const template = defaultTemplates.find(t => t.id === selectedTemplateId);

    if (!template) return;

    try {
      let completed = 0;
      for (const row of data) {
        // Skip empty rows
        if (!Object.values(row).some(x => x)) continue;

        const certData: any = {};
        // Map columns to standard fields or custom fields
        // For simplicity v1: we assume standard fields or direct mapping
        // We'll map 'Name' -> recipientName if accessible, else use raw

        // Simple heuristic mapping or user manual mapping (implementing manual basic now)
        certData.recipientName = row[mapping.recipientName || 'Name'] || row['name'] || row['Recipient Name'] || 'Unknown';
        certData.courseName = row[mapping.courseName || 'Course'] || row['course'] || row['Course Name'] || 'Certificate';
        certData.date = row[mapping.date || 'Date'] || new Date().toLocaleDateString();
        certData.instructorName = row[mapping.instructorName || 'Instructor'] || 'Instructor';

        const pdfBytes = await generateCertificatePDF({ template, data: certData });
        zip.file(`${certData.recipientName.replace(/[^a-z0-9]/gi, '_')}_certificate.pdf`, pdfBytes);

        completed++;
        setProgress(Math.round((completed / data.length) * 100));
      }

      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'certificates_bulk.zip');
    } catch (e) {
      console.error(e);
      alert('Error generating batch');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Bulk Certificate Generation</h1>
          <p className="text-muted-foreground">Generate hundreds of certificates from a single CSV file.</p>
        </div>

        {/* Step 1: Upload */}
        <Card className="border-border shadow-sm bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
              Upload Data
            </CardTitle>
            <CardDescription className="text-muted-foreground">Upload a CSV file containing recipient details (Name, Course, Date, etc.)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:bg-accent/50 transition-colors group">
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
                id="csv-upload"
              />
              <label htmlFor="csv-upload" className="cursor-pointer flex flex-col items-center">
                <FileSpreadsheet className="w-12 h-12 text-muted-foreground mb-4 group-hover:text-primary transition-colors" />
                <span className="text-lg font-medium text-foreground">Click to upload CSV</span>
                <span className="text-sm text-muted-foreground mt-1">or drag and drop</span>
              </label>
            </div>
            {file && (
              <div className="mt-4 flex items-center gap-2 text-sm text-green-600 bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                <Check className="w-4 h-4" />
                Uploaded: {file.name} ({data.length} rows)
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 2: Configure & Map */}
        {data.length > 0 && (
          <Card className="border-border shadow-sm animate-fadeIn bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
                Configure Generation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Select Template</label>
                  <select
                    className="w-full rounded-lg border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-ring"
                    value={selectedTemplateId}
                    onChange={(e) => setSelectedTemplateId(e.target.value)}
                  >
                    {allTemplates.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-foreground">Map CSV Columns to Certificate Fields</h3>
                <div className="grid gap-4">
                  {['recipientName', 'courseName', 'date', 'instructorName'].map(field => (
                    <div key={field} className="grid grid-cols-3 items-center gap-4">
                      <label className="text-sm text-muted-foreground capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
                      <select
                        className="col-span-2 rounded-lg border-input bg-background p-2 text-sm text-foreground focus:ring-2 focus:ring-ring"
                        onChange={(e) => setMapping(prev => ({ ...prev, [field]: e.target.value }))}
                        defaultValue=""
                      >
                        <option value="">Auto-detect</option>
                        {columns.map(col => (
                          <option key={col} value={col}>{col}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleGenerateValues}
                disabled={generating}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-lg"
              >
                {generating ? `Generating... ${progress}%` : 'Generate & Download ZIP'}
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
