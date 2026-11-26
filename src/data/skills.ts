export type SkillIcon =
  | "git"
  | "database"
  | "javascript"
  | "html"
  | "bootstrap"
  | "tailwind"
  | "node"
  | "python"
  | "java"
  | "react";

export type Skill = {
  name: string;
  icon: SkillIcon;
};

export const skills: Skill[] = [
  { name: "React", icon: "react" },
  { name: "JavaScript", icon: "javascript" },
  { name: "HTML y CSS", icon: "html" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Node.js", icon: "node" },
  { name: "Python", icon: "python" },
  { name: "Java", icon: "java" },
  { name: "SQL y MongoDB", icon: "database" },
  { name: "Git y GitHub", icon: "git" },
];
