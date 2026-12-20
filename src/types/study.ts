export interface SubjectLink {
  url: string;
  label: string;
}

export interface Subject {
  code: string;
  name: string;
  description: string;
  image?: string;
  externalLink?: SubjectLink;
  projectLink?: SubjectLink;
}

export interface Semester {
  id: string;
  name: string;
  note: string;
  credits: number;
  color: string;
  subjects: Subject[];
}
