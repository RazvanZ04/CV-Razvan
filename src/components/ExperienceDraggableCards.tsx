import React from "react";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";

const experienceCards = [
  {
    title: "Line Cook",
    subtitle: "Wyoming 2024 Work&Travel",
    description: "100+ covers per shift during peak service",
    image: "/images/wyoming-line-cook.jpeg",
    className: "absolute top-10 left-[20%] rotate-[-5deg]",
  },
  {
    title: "Prep Cook",
    subtitle: "Wyoming 2024 Work&Travel",
    description: "FIFO inventory management & precision prep",
    image: "/images/wyoming-prep-cook.jpeg",
    className: "absolute top-40 left-[25%] rotate-[-7deg]",
  },
  {
    title: "Hospitality Crew",
    subtitle: "Wyoming 2024 Work&Travel",
    description: "3 concurrent roles in a busy hotel environment",
    image: "/images/occidental-hotel.jpeg",
    className: "absolute top-5 left-[40%] rotate-[8deg]",
  },
  {
    title: "Romanian Red Cross",
    subtitle: "Niagara Falls 2025 Work&Travel",
    description: "Emergency-aid logistics & First Aid certified",
    image: "/images/niagara-falls-2025.jpeg",
    className: "absolute top-32 left-[55%] rotate-[10deg]",
  },
  {
    title: "UNTOLD Festival",
    subtitle: "Niagara Falls 2025 Work&Travel",
    description: "Supported production across 2 festival editions",
    image: "/images/worktravel-2025.jpeg",
    className: "absolute top-20 right-[35%] rotate-[2deg]",
  },
  {
    title: "Romanian Creative Week",
    subtitle: "Niagara Falls 2025 Work&Travel",
    description: "Logistical support for art installations & events",
    image: "/images/worktravel-2025-niagara.jpeg",
    className: "absolute top-24 left-[45%] rotate-[-7deg]",
  },
  {
    title: "Romanian Red Cross",
    subtitle: "Red Cross",
    description: "Emergency-aid logistics & First Aid certified",
    image: "/images/red-cross.jpeg",
    className: "absolute top-60 left-[30%] rotate-[5deg]",
  },
];

export default function ExperienceDraggableCards() {
  return (
    <DraggableCardContainer className="relative flex min-h-[700px] w-full max-w-[95vw] mx-auto items-center justify-center overflow-hidden rounded-2xl border-2 border-slate-700/60 bg-slate-950/30 backdrop-blur-sm shadow-2xl shadow-blue-500/5">
      {experienceCards.map((card) => (
        <DraggableCardBody key={card.title} className={card.className}>
          {card.image && (
            <img
              src={card.image}
              alt={card.title}
              className="pointer-events-none relative z-10 h-80 w-80 rounded-2xl object-cover border border-slate-800/60 shadow-2xl shadow-black/30"
            />
          )}
          <div className="mt-5 text-center">
            {card.image ? (
              <p className="text-lg font-semibold text-white">
                {card.subtitle}
              </p>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-blue-400">
                  {card.subtitle}
                </p>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed max-w-64 mx-auto">
                  {card.description}
                </p>
              </>
            )}
          </div>
        </DraggableCardBody>
      ))}
    </DraggableCardContainer>
  );
}
