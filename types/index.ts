import { LucideIcon } from "lucide-react";

export interface Service {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  number: string;
  label: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  label: string;
  value: string;
}

export type FormData = {
  name: string;
  email: string;
  message: string;
};
