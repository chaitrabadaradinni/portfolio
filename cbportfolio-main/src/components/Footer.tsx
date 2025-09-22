import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-8">
        <div className="text-center space-y-4">
          {/* Removed 'Made with love' section as requested */}
          
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Chaitra Badaradinni. All rights reserved.
          </div>
          
          {/* Removed bottom line as requested */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;