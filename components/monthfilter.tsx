"use client";
import { useState } from "react";
import { StarInfo } from "./starinfo";
import { ScrollCard } from "@/components/ParallaxStarCard";
type StarResult = {
    jpName: string;
    azimuth: number;
    altitude: number;
    imageUrl: string;
    englishname: string;
    months: number[];
  };
  type StarTabProps = {
    stars: StarResult[];
  };
export function StarTab({stars}:StarTabProps){
    const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);
    const month = Array.from({length:12},(_,i) => i+1);
    const filtered = stars.filter(star => star.months.includes(selectedMonth));
    return (
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-2 mb-6 flex-wrap justify-center">
          {month.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMonth(m)}
              className={`px-3 py-1 rounded-full text-sm ${
                m === selectedMonth ? "bg-star text-black" : "border border-border-subtle"
              }`}
            >
              {m}月
            </button>
          ))}
        </div>
    
        <div className="grid grid-cols-2 gap-6">
          {filtered.map((star,index) => (
             <ScrollCard key={star.jpName} index={index}>
            <StarInfo
              key={star.jpName}
              name={star.jpName}
              englishname={star.englishname}
              azimuth={star.azimuth}
              altitude={star.altitude}
              imageUrl={star.imageUrl}
            />
            </ScrollCard>
          ))}
        </div>
      </div>
    );
}
