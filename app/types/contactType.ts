import React from "react";

export interface ContactItem {
  label: string;
  value: string;
  icon: React.ReactNode;
  link?: string;
  copy?: boolean;
}
