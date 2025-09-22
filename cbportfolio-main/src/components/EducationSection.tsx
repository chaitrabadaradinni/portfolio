import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, TrendingUp } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      institution: "KLE Institute of Technology, Hubli",
      degree: "B.E. in Electronics & Communication Engineering",
      period: "2022 - 2026",
      score: "8.44 CGPA (76.9%)",
      current: true,
    },
    {
      institution: "Konnur PU College, Yallatti",
      degree: "PUC in PCMCs",
      period: "2020 - 2022",
      score: "94.33%",
      current: false,
    },
    {
      institution: "Poornapragna English High School, Ramapura",
      degree: "SSLC",
      period: "2020",
      score: "88.64%",
      current: false,
    },
  ];

  return (
    <Section id="education" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index} className="gradient-card border-border shadow-card hover:shadow-glow transition-smooth">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg md:text-xl text-foreground">
                      {edu.institution}
                    </CardTitle>
                    <p className="text-muted-foreground">{edu.degree}</p>
                  </div>
                </div>
                {edu.current && (
                  <Badge variant="secondary" className="w-fit">
                    Current
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  <span>{edu.score}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default EducationSection;