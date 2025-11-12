import { useLocation } from "wouter";
import { Activity, Droplet, Heart, Timer } from "lucide-react";
import { motion } from "framer-motion";

interface NavItem {
  id: string;
  label: string;
  icon: typeof Activity;
  path: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Activity, path: "/" },
  { id: "steps", label: "Steps", icon: Activity, path: "/steps" },
  { id: "water", label: "Water", icon: Droplet, path: "/water" },
  { id: "yoga", label: "Yoga", icon: Heart, path: "/yoga" },
  { id: "meditation", label: "Meditate", icon: Timer, path: "/meditation" },
];

export function BottomNav() {
  const [location, setLocation] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border pb-safe">
      <div className="flex items-center justify-around h-20 max-w-2xl mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setLocation(item.path)}
              className="flex flex-col items-center justify-center flex-1 min-w-0 h-full relative hover-elevate active-elevate-2"
              data-testid={`nav-${item.id}`}
            >
              <motion.div
                className="flex flex-col items-center justify-center gap-1"
                animate={{
                  scale: isActive ? 1 : 0.95,
                  y: isActive ? -2 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="relative">
                  {isActive && (
                    <motion.div
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full"
                      layoutId="activeIndicator"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    />
                  )}
                  <Icon
                    className={`w-6 h-6 transition-colors duration-300 ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>
                <span
                  className={`text-xs font-medium transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </span>
              </motion.div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
