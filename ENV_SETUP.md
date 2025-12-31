# Environment Variables Setup

To run this application, create a `.env.local` file in the root directory with the following variables:

## Required

### Google Gemini API
```
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

## Optional (for persistent storage and user authentication)

### Supabase
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

Create a free Supabase project at: https://supabase.com

## Notes

- The application will work without Supabase, but certificate history won't be persisted
- Authenticated users can save and manage their certificate templates and history
