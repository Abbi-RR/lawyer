"use client";

import { useState } from "react";
import { Scale, Briefcase, Heart, Building2, Landmark } from "lucide-react";

const areas = [
  { name: "Pidana", icon: Scale },
  { name: "Perdata", icon: Briefcase },
  { name: "Perceraian", icon: Heart },
  { name: "Bisnis", icon: Building2 },
  { name: "Pajak", icon: Landmark },
];

export default function PracticeArea() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <h2 className="font-semibold text-lg mb-6 text-gray-900">
        Area Praktik
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {areas.map((a, i) => {
          const Icon = a.icon;
          const isActive = active === i;

          return (
            <div
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={`bg-gray-50 p-4 rounded-2xl border transition cursor-pointer hover:scale-[1.05]
                ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "border-gray-100 hover:bg-green-50"
                }
              `}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <Icon />
                </div>
                <p className="text-sm">{a.name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}