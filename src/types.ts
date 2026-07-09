export interface Threat {
  id: string;
  title: string;
  iconName: string; // Used to dynamically select Lucide icons
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  howItWorks: string;
  target: string;
  example: string;
  prevention: string[];
}

export interface NewsSlide {
  id: number;
  image: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
}

export interface Report {
  id: string;
  type: string;
  description: string;
  date: string;
  reporterName: string;
  contact: string;
  status: "pending" | "analyzing" | "resolved" | "broadcasted";
  evidenceCount: number;
  urgency: "normal" | "urgent" | "critical";
}

export interface LiveAttack {
  id: string;
  source: string;
  target: string;
  type: string;
  timestamp: string;
}
