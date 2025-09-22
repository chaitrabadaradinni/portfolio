import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, FileText, Code } from "lucide-react";

const AchievementsSection = () => {
  const achievements = [
    {
      title: "First Place in Mini-Project Exhibition",
      description: "Secured first place for 'Seven Segment Display using Arduino' project",
      icon: Trophy,
      category: "Competition",
      color: "text-yellow-400",
    },
    {
      title: "Boot Camp Training on Drone Electronics",
      description: "Successfully completed comprehensive training program on drone electronics and control systems",
      icon: FileText,
      category: "Training",
      color: "text-blue-400",
    },
    {
      title: "Java Programming Certification",
      description: "Received certificate of completion for Java language study",
      icon: FileText,
      category: "Programming",
      color: "text-green-400",
    },
    {
      title: "Python Programming Certification",
      description: "Completed Python programming course with certification",
      icon: FileText,
      category: "Programming",
      color: "text-purple-400",
    },
    {
      title: "Insignia Hackathon Participation",
      description: "Built a Data Extractor for Lead Generation using HTML, CSS, JavaScript, and Node.js",
      icon: Award,
      category: "Hackathon",
      color: "text-orange-400",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Competition":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "Training":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Programming":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "Hackathon":
        return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <Section id="achievements" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements & Certifications</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <Card key={index} className="gradient-card border-border shadow-card hover:shadow-glow transition-smooth group">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                  <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {achievement.title}
                    </h3>
                    <Badge variant="outline" className={getCategoryColor(achievement.category)}>
                      {achievement.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Card className="gradient-card border-border shadow-card max-w-2xl mx-auto">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 justify-center mb-4">
              <Trophy className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-semibold">Academic Excellence</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">8.44</div>
                <div className="text-sm text-muted-foreground">Current CGPA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">94.33%</div>
                <div className="text-sm text-muted-foreground">PUC Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">88.64%</div>
                <div className="text-sm text-muted-foreground">SSLC Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};

export default AchievementsSection;