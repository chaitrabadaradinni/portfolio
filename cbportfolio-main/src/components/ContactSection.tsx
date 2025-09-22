import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "chaitrambadaradinni@gmail.com",
      action: "mailto:chaitrambadaradinni@gmail.com",
      color: "text-blue-400",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-7483912115",
      action: "tel:+917483912115",
      color: "text-green-400",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "chaitra-badaradinni",
      action: "https://linkedin.com/in/chaitra-badaradinni-13005025a",
      color: "text-blue-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hubli, Karnataka, India",
      action: null,
      color: "text-purple-400",
    },
  ];

  return (
    <Section id="contact" className="animate-slide-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, collaborations, or just having a conversation 
          about technology and innovation. Feel free to reach out!
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="gradient-card border-border shadow-card shadow-glow">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-primary mb-6">Contact Information</h3>
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary/20 transition-smooth">
                      <contact.icon className={`w-5 h-5 ${contact.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{contact.label}</p>
                      {contact.action ? (
                        <a
                          href={contact.action}
                          target={contact.action.startsWith("http") ? "_blank" : undefined}
                          rel={contact.action.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-foreground hover:text-primary transition-smooth"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{contact.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-primary mb-6">Let's Connect</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're looking for a passionate engineer to join your team, 
                  want to collaborate on a project, or simply want to discuss the latest 
                  trends in electronics and web development, I'd love to hear from you.
                </p>
                <div className="space-y-4">
                  <a href="mailto:chaitrambadaradinni@gmail.com" className="block w-full">
                    <Button className="w-full gradient-primary text-primary-foreground hover:shadow-glow transition-smooth">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                  </a>
                  <a href="https://linkedin.com/in/chaitra-badaradinni-13005025a" target="_blank" rel="noopener noreferrer" className="block w-full">
                    <Button variant="outline" className="w-full hover:bg-primary/10 transition-smooth">
                      <Linkedin className="w-4 h-4 mr-2" />
                      Connect on LinkedIn
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
};

export default ContactSection;