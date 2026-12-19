export type Project = {
  id: string;
  name: string;
  status: "On track" | "At risk" | "Planning";
  progress: number;
};
