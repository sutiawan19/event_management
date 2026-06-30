export type RegistrationStatus = "Pending" | "Accepted" | "Rejected";

export type ProgramStatus = "Open" | "Closed" | "Coming Soon";

export type AchievementType =
  | "Beginner Committee"
  | "Active Committee"
  | "Senior Committee"
  | "Coordinator"
  | "Chairman";

export interface Division {
  id: string;
  name: string;
  responsibilities: string;
  quota: number;
  remainingQuota: number;
  questions: DivisionQuestion[];
}

export interface DivisionQuestion {
  id: string;
  label: string;
  type: "text" | "textarea";
  required: boolean;
}

export interface OrgMember {
  role: "Chairman" | "Vice Chairman" | "Secretary" | "Treasurer";
  name: string;
  nim: string;
  avatar?: string;
}

export interface TimelineItem {
  phase: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  requirements: string[];
  status: ProgramStatus;
  participantCount: number;
  banner: string;
  divisions: Division[];
  orgStructure: OrgMember[];
  timeline: TimelineItem[];
  gallery: GalleryPhoto[];
  faq: FAQ[];
  whatsappGroup?: string;
  category: string;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Applicant {
  id: string;
  registrationCode: string;
  fullName: string;
  nim: string;
  whatsapp: string;
  programId: string;
  programName: string;
  divisionId: string;
  divisionName: string;
  status: RegistrationStatus;
  answers: Record<string, string>;
  appliedAt: string;
  isCoordinator?: boolean;
}

export interface Member {
  id: string;
  name: string;
  nim: string;
  programsJoined: number;
  certificatesEarned: number;
  achievements: AchievementType[];
  avatar?: string;
}

export interface Certificate {
  id: string;
  applicantId: string;
  participantName: string;
  programName: string;
  divisionName: string;
  issuedAt: string;
  verifyCode: string;
  downloadUrl?: string;
}

export interface StatCard {
  label: string;
  value: number;
  suffix?: string;
}
