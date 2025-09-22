import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <Section id="about" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Career Objective</h3>
              <p className="text-muted-foreground leading-relaxed">
                To contribute my skills and creativity in a dynamic work environment that fosters 
                professional growth while driving innovation and efficiency to support the organization's success.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Interests & Passions</h3>
              <div className="flex flex-wrap gap-2">
                {["Reading Books", "Learning New Skills", "Travelling", "Software Development", "Technology Innovation"].map((interest) => (
                  <span key={interest} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;