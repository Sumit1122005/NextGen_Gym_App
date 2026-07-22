"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Unit = "metric" | "imperial";

interface BmiResult {
  value: number;
  category: string;
  color: string;
  advice: string;
}

function getCategory(bmi: number): Omit<BmiResult, "value"> {
  if (bmi < 18.5)
    return {
      category: "Underweight",
      color: "#60A5FA",
      advice:
        "Consider a structured strength program with a calorie surplus to build healthy lean mass.",
    };
  if (bmi < 25)
    return {
      category: "Healthy Weight",
      color: "#A3FF12",
      advice:
        "You're in a healthy range. Focus on strength training and consistent nutrition to maintain it.",
    };
  if (bmi < 30)
    return {
      category: "Overweight",
      color: "#FBBF24",
      advice:
        "A mix of strength training and metabolic conditioning, paired with a modest calorie deficit, can help.",
    };
  return {
    category: "Obese",
    color: "#F87171",
    advice:
      "We recommend booking a free consultation with our nutrition coaches to build a sustainable plan.",
  };
}

export default function BmiCalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [result, setResult] = useState<BmiResult | null>(null);

  const calculate = () => {
    let bmi = 0;
    if (unit === "metric") {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      if (!h || !w) return;
      bmi = w / (h * h);
    } else {
      const ft = parseFloat(feet) || 0;
      const inch = parseFloat(inches) || 0;
      const w = parseFloat(weight);
      const totalInches = ft * 12 + inch;
      if (!totalInches || !w) return;
      bmi = (w / (totalInches * totalInches)) * 703;
    }
    const rounded = Math.round(bmi * 10) / 10;
    setResult({ value: rounded, ...getCategory(rounded) });
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setFeet("");
    setInches("");
    setResult(null);
  };

  const markerPosition = result
    ? Math.min(Math.max(((result.value - 12) / (40 - 12)) * 100, 2), 98)
    : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="glass-panel p-8">
        <div className="mb-6 flex items-center gap-1 rounded-full border border-white/10 bg-surface2/60 p-1 w-fit">
          <button
            onClick={() => setUnit("metric")}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              unit === "metric" ? "bg-primary text-primary-foreground" : "text-muted"
            )}
          >
            Metric
          </button>
          <button
            onClick={() => setUnit("imperial")}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              unit === "imperial" ? "bg-primary text-primary-foreground" : "text-muted"
            )}
          >
            Imperial
          </button>
        </div>

        <div className="space-y-5">
          {unit === "metric" ? (
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                min="0"
                placeholder="e.g. 175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="mt-2"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="feet">Height (ft)</Label>
                <Input
                  id="feet"
                  type="number"
                  min="0"
                  placeholder="5"
                  value={feet}
                  onChange={(e) => setFeet(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="inches">Height (in)</Label>
                <Input
                  id="inches"
                  type="number"
                  min="0"
                  placeholder="9"
                  value={inches}
                  onChange={(e) => setInches(e.target.value)}
                  className="mt-2"
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="weight">Weight ({unit === "metric" ? "kg" : "lbs"})</Label>
            <Input
              id="weight"
              type="number"
              min="0"
              placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-2"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button onClick={calculate} className="flex-1">
              <Calculator className="h-4 w-4" /> Calculate BMI
            </Button>
            <Button onClick={reset} variant="outline" size="icon" aria-label="Reset">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="glass-panel flex flex-col items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full"
            >
              <p className="text-sm uppercase tracking-widest text-muted">Your BMI</p>
              <p
                className="font-display text-6xl font-bold"
                style={{ color: result.color }}
              >
                {result.value}
              </p>
              <p className="mt-2 text-lg font-semibold" style={{ color: result.color }}>
                {result.category}
              </p>

              <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-gradient-to-r from-blue-400 via-primary via-40% to-red-400">
                <div className="relative h-full w-full">
                  <motion.div
                    initial={{ left: 0 }}
                    animate={{ left: `${markerPosition}%` }}
                    className="absolute top-1/2 h-4 w-4 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-background bg-white shadow-md"
                  />
                </div>
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted">
                <span>12</span>
                <span>26</span>
                <span>40</span>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-foreground/80">
                {result.advice}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3 text-muted"
            >
              <Calculator className="h-10 w-10" />
              <p>Enter your details to see your BMI result here.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
