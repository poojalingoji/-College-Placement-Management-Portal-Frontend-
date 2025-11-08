
export enum Role {
  TPO = 'TPO',
  HOD = 'HOD',
  STUDENT = 'STUDENT',
}

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface ParsedResume {
  name: string;
  contact: {
    email: string;
    phone: string;
  };
  summary: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    duration: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
}

export interface MatchResult {
  matchPercentage: number;
  analysis: string;
  strengths: string[];
  weaknesses: string[];
}
