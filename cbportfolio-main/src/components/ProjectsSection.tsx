import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, Globe, Zap } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Seven Segment Display using Arduino",
      date: "January 2023",
      description: "Developed an Arduino-based seven-segment display system that operates using digital output pins to control individual segments. Implemented multiplexing technique to rapidly switch between display digits, creating the illusion of simultaneous display.",
      technologies: ["Arduino", "C++", "Electronics", "Multiplexing"],
      icon: Zap,
    },
    {
      title: "Portfolio Website",
      date: "April 2025",
      description: "Built a personal portfolio website to showcase projects, achievements, and skills. Added interactive features and smooth UI animations using modern web technologies for an engaging user experience.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "UI/UX"],
      icon: Globe,
    },
    {
      title: "Data Extractor for Lead Generation",
      date: "Hackathon Project",
      description: "Participated in Insignia Hackathon and developed a comprehensive data extraction tool for lead generation. The application extracts emails and exports them into CSV files for business use.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
      icon: Award,
      achievement: "🎯 Hackathon Participant",
    },
  ];

  return (
    <Section id="projects" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="gradient-card border-border shadow-card hover:shadow-glow transition-smooth">
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg text-foreground mb-2">
                    {project.title}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{project.date}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.achievement && (
                <div className="text-sm text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                  {project.achievement}
                </div>
              )}
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default ProjectsSection;