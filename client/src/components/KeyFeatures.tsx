import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Lottie from "lottie-react";

// Import Lottie animations
import academicAnimation from "@/components/lottie/academic.json";
import sportsAnimation from "@/components/lottie/sports.json";
import infrastructureAnimation from "@/components/lottie/infrastructure.json";
import facultyAnimation from "@/components/lottie/faculty.json";
import activitiesAnimation from "@/components/lottie/activities.json";


export interface Feature {
  id: number;
  icon: "academic" | "sports" | "infrastructure" | "faculty" | "activities";
  title: string;
  description: string;
}

interface KeyFeaturesProps {
  features: Feature[];
}

const animationMap = {
  academic: academicAnimation,
  sports: sportsAnimation,
  infrastructure: infrastructureAnimation,
  faculty: facultyAnimation,
  activities: activitiesAnimation,
};

export function KeyFeatures({ features }: KeyFeaturesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            // Animation is mapped from the feature icon
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 hover:shadow-xl transition-all duration-300 h-full hover:scale-105 rounded-2xl">
                  <div className="w-24 h-24 mx-auto mb-6">
                    <Lottie 
                      animationData={animationMap[feature.icon]} 
                      loop={true}
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-center">{feature.title}</h3>
                  <p className="text-muted-foreground text-center">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
