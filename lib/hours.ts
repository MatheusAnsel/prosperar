import { company } from "./company";

const dayNames: Record<string, string> = {
  Monday: "Seg",
  Tuesday: "Ter",
  Wednesday: "Qua",
  Thursday: "Qui",
  Friday: "Sex",
  Saturday: "Sáb",
  Sunday: "Dom",
};

export function formatOpeningHours(): string[] {
  return company.openingHours.map((h) => {
    const days = h.days.map((d) => dayNames[d] ?? d);
    const label = days.length > 2 ? `${days[0]} a ${days[days.length - 1]}` : days.join(" e ");
    return `${label}: ${h.opens} às ${h.closes}`;
  });
}
