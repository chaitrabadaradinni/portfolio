import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Globe } from "lucide-react";

const InternshipSection = () => {
  const internship = {
    title: "Web Development Intern",
    company: "SystemTron",
    period: "March 2025 - April 2025",
    responsibilities: [
      "Assisted in the development of responsive web applications using HTML, CSS, JavaScript",
      "Contributed to real-world project modules, enhancing website performance and user experience",
    ],
  };

  return (
    <Section id="internship" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Internship</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="gradient-card border-border shadow-card">
          <CardHeader>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">
                  {internship.title} - {internship.company}
                </CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                  <Calendar className="w-4 h-4" />
                  <span>{internship.period}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {internship.responsibilities.map((responsibility, index) => (
                <li key={index} className="text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  {responsibility}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};

export default InternshipSection;