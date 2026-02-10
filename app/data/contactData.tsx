import { ContactItem } from "../types/contactType";

import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  Send,
} from "lucide-react";

import { SiLeetcode } from "react-icons/si";

export const contacts: ContactItem[] = [
  {
    label: "Email",
    value: "masoomsingh0801@gmail.com",
    icon: <Mail className="w-5 h-5 text-white" />,
    copy: true,
  },
  {
    label: "LinkedIn",
    value: "masoom-singh-316b9b263",
    icon: <Linkedin className="w-5 h-5 text-blue-500" />,
    link: "https://www.linkedin.com/in/masoom-singh-316b9b263/",
  },
  {
    label: "LeetCode",
    value: "devmasoom",
    icon: <SiLeetcode className="w-5 h-5 text-orange-400" />,
    link: "https://leetcode.com/devmasoom",
  },
  {
    label: "GitHub",
    value: "@masoom08",
    icon: <Github className="w-5 h-5 text-white" />,
    link: "https://github.com/masoom08",
  },
  {
    label: "Telegram",
    value: "masoomsingh",
    icon: <Send className="w-5 h-5 text-sky-400" />,
    link: "https://t.me/masoomsingh",
  },
  {
    label: "Twitter",
    value: "MasoomSingh08",
    icon: <Twitter className="w-5 h-5 text-white" />,
    link: "https://x.com/MasoomSingh08",
  },
];
