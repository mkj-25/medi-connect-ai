import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">
              MediConnect
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/assistant" className="hover:text-primary transition-colors">Health Assistant</Link>
            <Link to="/records" className="hover:text-primary transition-colors">Health Records</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            © 2025 MediConnect. Microsoft Imagine Cup.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
