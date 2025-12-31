# 🎓 AI-Powered Certificate Generator

A modern, production-ready web application for generating professional certificates using AI, pre-made templates, or custom designs. Built with Next.js 14, TypeScript, Tailwind CSS, and powered by Google Gemini AI.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **🤖 AI-Powered Generation**: Describe your certificate in natural language and let Google Gemini AI design it for you
- **📦 Pre-made Templates**: Choose from professionally designed templates (Professional, Academic, Workshop)
- **🎨 Custom Import**: Upload your own certificate designs (PDF, PNG, JPG) - *Coming Soon*
- **📄 PDF Export**: Generate high-quality PDFs client-side
- **🔐 Optional Authentication**: Use anonymously or sign in to save your history
- **📱 Fully Responsive**: Beautiful design on all devices
- **⚡ Fast & Modern**: Built with Next.js App Router for optimal performance

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key (free tier available)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ai-powered-certificate-generator.git
cd ai-powered-certificate-generator
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
# Required - Get your key at https://makersuite.google.com/app/apikey
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

# Optional - For persistent storage and authentication
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### Method 1: Use Pre-made Templates
1. Navigate to "Browse Templates"
2. Filter by category (Professional, Academic, Workshop)
3. Click "Use This Template"
4. Fill in certificate details (name, course, date, etc.)
5. Download PDF

### Method 2: AI Generation
1. Click "Generate with AI"
2. Describe your ideal certificate
3. Select category
4. Let AI create a custom template
5. Customize and download

### Method 3: Custom Import *(Coming Soon)*
1. Upload your certificate design
2. Define dynamic fields
3. Generate certificates with your template

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI**: [Google Gemini API](https://ai.google.dev/)
- **PDF**: [pdf-lib](https://pdf-lib.js.org/)
- **Database**: [Supabase](https://supabase.com/) (Optional)
- **Fonts**: Inter & Playfair Display

## 📁 Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── generate/
│   │   ├── ai/              # AI generation interface
│   │   └── [id]/            # Certificate editor
│   ├── templates/           # Template gallery
│   ├── page.tsx             # Landing page
│   └── layout.tsx           # Root layout
├── components/              # React components
│   └── ui/                  # Reusable UI components
├── lib/                     # Core libraries
│   ├── ai/                  # Gemini AI integration
│   ├── pdf/                 # PDF generation
│   └── supabase/            # Database client
├── types/                   # TypeScript types
├── data/                    # Pre-made templates
└── public/                  # Static assets
```

## 🎨 Design System

- **Colors**: Premium blue and purple gradients
- **Typography**: Inter (body) + Playfair Display (headings)
- **Animations**: Smooth fade-in, slide-in, scale effects
- **Effects**: Glassmorphism, gradient text, custom scrollbars

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-powered-certificate-generator)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy `/out` directory to Netlify

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Yes | Google Gemini API key for AI generation |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL for authentication |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anonymous key |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Google Gemini](https://ai.google.dev/) - AI capabilities
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [pdf-lib](https://pdf-lib.js.org/) - PDF generation
- [Supabase](https://supabase.com/) - Backend services

## 📧 Support

For support, email support@example.com or open an issue in the repository.

---

**Built with ❤️ using Next.js and Google Gemini AI**
