import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ArrowDown, Mail, Phone, Linkedin } from "lucide-react";

const HeroSection = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="text-center z-10 relative animate-fade-in">
        <div className="mb-6">
          <h2 className="text-lg md:text-xl text-muted-foreground mb-2">Hello, I'm</h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-primary bg-clip-text text-transparent mb-4">
            Chaitra Badaradinni
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-2">
            Frontend Developer & Technology Enthusiast
          </p>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating beautiful, responsive web applications and user interfaces 
            that deliver exceptional user experiences through modern frontend technologies.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button 
            size="lg" 
            className="gradient-primary text-primary-foreground hover:shadow-glow transition-smooth"
            onClick={scrollToAbout}
          >
            Learn More About Me
          </Button>
          <div className="flex gap-4">
            <Button variant="outline" size="icon" asChild>
              <a href="mailto:chaitrambadaradinni@gmail.com" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="tel:+917483912115" aria-label="Phone">
                <Phone className="w-4 h-4" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <a href="https://linkedin.com/in/chaitra-badaradinni-13005025a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="icon"
          onClick={scrollToAbout}
          className="animate-bounce mx-auto"
          aria-label="Scroll to about section"
        >
          <ArrowDown className="w-6 h-6" />
        </Button>
      </div>
    </Section>
  );
};

export default HeroSection;