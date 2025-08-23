import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MessageSquare, Cpu, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the purpose and capabilities of IntelliChat.",
};

export default function AboutPage() {
  const features = [
    {
      icon: <MessageSquare className="h-8 w-8 text-primary" />,
      title: "Natural Conversation",
      description:
        "Engage in fluid, natural conversations. Our AI is designed to understand context and respond in a human-like manner.",
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "Powered by GenAI",
      description:
        "Leveraging state-of-the-art Generative AI models to provide intelligent, relevant, and helpful responses in real-time.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Secure & Private",
      description:
        "Your conversations are your own. We are committed to protecting your privacy and ensuring your data is secure.",
    },
  ];

  return (
    <div className="flex-1 bg-background py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            About IntelliChat
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover the technology and vision behind your personal AI
            companion.
          </p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              IntelliChat was born from a simple idea: to make advanced AI
              accessible and useful for everyone. We believe in the power of
              conversation to solve problems, spark creativity, and provide
              companionship. Our mission is to build an AI chatbot that is not
              just a tool, but a reliable and engaging partner in your daily
              digital life.
            </p>
            <p>
              We are focused on creating a seamless and intuitive user
              experience, ensuring that interacting with our AI feels as natural
              as talking to a friend. By integrating cutting-edge technology
              with a user-centric design, we aim to push the boundaries of
              what's possible in human-AI interaction.
            </p>
          </CardContent>
        </Card>

        <div className="mt-12">
          <h2 className="text-3xl font-bold text-center font-headline">
            Features & Capabilities
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle className="mt-4 font-headline">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
