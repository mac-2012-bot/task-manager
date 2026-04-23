import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  if (typeof date === "string") {
    date = new Date(date)
  }
  return date.toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function calculatePriorityLevel(priority: "low" | "medium" | "high"): number {
  const levels = { low: 1, medium: 2, high: 3 }
  return levels[priority]
}

export function getPriorityColor(priority: "low" | "medium" | "high"): string {
  const colors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  }
  return colors[priority]
}

export function getPriorityLabel(priority: "low" | "medium" | "high"): string {
  const labels = {
    low: "Baixa",
    medium: "Média",
    high: "Alta",
  }
  return labels[priority]
}
