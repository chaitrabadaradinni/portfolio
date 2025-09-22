import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Code, Wrench, Monitor, Users, ChevronDown, Coffee, Palette, Terminal, Database, Settings, Cpu, Globe, MessageSquare, Lightbulb, Users2, Target } from "lucide-react";
import { useState } from "react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Java", icon: Coffee },
        { name: "C++", icon: Terminal },
        { name: "Python", icon: Terminal },
        { name: "HTML", icon: Globe },
        { name: "CSS", icon: Palette },
        { name: "JavaScript", icon: Code }
      ],
      color: "text-blue-400",
    },
    {
      title: "Tools & Software",
      icon: Wrench,
      skills: [
        { name: "Excel", icon: Database },
        { name: "PowerPoint", icon: Monitor },
        { name: "Matlab", icon: Settings }
      ],
      color: "text-green-400",
    },
    {
      title: "Development Platforms",
      icon: Monitor,
      skills: [
        { name: "IntelliJ", icon: Cpu },
        { name: "Eclipse", icon: Cpu },
        { name: "Arduino IDE", icon: Settings }
      ],
      color: "text-purple-400",
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        { name: "Communication", icon: MessageSquare },
        { name: "Leadership", icon: Users2 },
        { name: "Problem Solving", icon: Lightbulb },
        { name: "Critical Thinking", icon: Target }
      ],
      color: "text-orange-400",
    },
  ];

  const concepts = ["OOPS", "DBMS", "Frontend Development"];
  const [openCategories, setOpenCategories] = useState<number[]>([]);

  const toggleCategory = (index: number) => {
    setOpenCategories(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <Section id="skills" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-3xl mx-auto space-y-4 mb-8">
        {skillCategories.map((category, index) => (
          <Collapsible 
            key={index} 
            open={openCategories.includes(index)}
            onOpenChange={() => toggleCategory(index)}
          >
            <Card className="gradient-card border-border shadow-card hover:shadow-glow transition-smooth">
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-primary/5 transition-smooth">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <category.icon className={`w-6 h-6 ${category.color}`} />
                      </div>
                      {category.title}
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform ${openCategories.includes(index) ? 'rotate-180' : ''}`} />
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent>
                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-primary/5 transition-smooth">
                        <skill.icon className="w-4 h-4 text-primary" />
                        <span className="text-foreground">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        ))}
      </div>

      {/* Core Concepts card removed as requested */}
    </Section>
  );
};

export default SkillsSection;