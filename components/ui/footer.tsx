export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm text-muted-foreground py-12 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-xl font-bold text-foreground mb-4">CertAI</div>
            <p className="text-sm leading-relaxed max-w-sm">
              The professional standard for automated certificate generation.
              Trusted by educational institutions and corporations worldwide.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/templates" className="hover:text-primary transition-colors">Templates</a></li>
              <li><a href="/generate/bulk" className="hover:text-primary transition-colors">Bulk Generation</a></li>
              <li><a href="/generate/ai" className="hover:text-primary transition-colors">AI Designer</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 CertAI Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {/* Social icons could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}
