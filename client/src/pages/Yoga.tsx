import { useState } from "react";
import { Heart, Clock, ChevronDown, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { YOGA_ROUTINES } from "@shared/schema";
import { motion } from "framer-motion";

export default function Yoga() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["All", "Flexibility", "Strength", "Relaxation"];

  const filteredRoutines = YOGA_ROUTINES.filter((routine) => {
    const matchesSearch =
      routine.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      routine.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || selectedCategory === "All" || routine.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-chart-1 text-primary-foreground";
      case "Intermediate":
        return "bg-chart-4 text-primary-foreground";
      case "Advanced":
        return "bg-chart-5 text-primary-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold font-display text-foreground mb-1" data-testid="text-header">
          Yoga Guide
        </h1>
        <p className="text-muted-foreground" data-testid="text-subtitle">Choose your practice</p>
      </motion.div>

      <div className="max-w-2xl mx-auto w-full">
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search routines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-yoga"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category || (category === "All" && !selectedCategory) ? "default" : "secondary"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedCategory(category === "All" ? null : category)}
                data-testid={`badge-category-${category.toLowerCase()}`}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Accordion type="single" collapsible className="space-y-4">
            {filteredRoutines.map((routine, index) => (
              <motion.div
                key={routine.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <AccordionItem value={routine.id} className="border-none">
                  <Card>
                    <AccordionTrigger className="hover:no-underline px-6 py-4" data-testid={`accordion-routine-${routine.id}`}>
                      <div className="flex items-start justify-between w-full pr-4">
                        <div className="text-left">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-foreground">
                              {routine.title}
                            </h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {routine.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <Badge className={getDifficultyColor(routine.difficulty)}>
                              {routine.difficulty}
                            </Badge>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {routine.duration} min
                            </Badge>
                            <Badge variant="outline">
                              {routine.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <div className="pt-4 border-t border-border">
                        <h4 className="font-medium text-foreground mb-3">
                          Steps:
                        </h4>
                        <ol className="space-y-3">
                          {routine.steps.map((step, stepIndex) => (
                            <li
                              key={stepIndex}
                              className="flex gap-3 text-sm text-foreground"
                            >
                              <span className="font-semibold text-primary min-w-[24px]">
                                {stepIndex + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>

          {filteredRoutines.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  No routines found matching your search
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
