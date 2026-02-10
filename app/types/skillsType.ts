export type SkillItem = {
  name: string;
  icon: string;
  description: string;
  tags: string[];
};

export type SkillCategory = {
  title: string;
  items: SkillItem[];
};
