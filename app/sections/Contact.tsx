"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  Send,
  MessageCircle,
  Phone,
  Disc,
  ExternalLink,
  Copy,
} from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { useState } from "react";
import emailjs from "@emailjs/browser";


type ContactItem = {
  label: string;
  value: string;
  icon: React.ReactNode;
  link?: string;
  copy?: boolean;
};

const contacts: ContactItem[] = [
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
  
  // {
  //   label: "Discord",
  //   value: "me_NKP",
  //   icon: <Disc className="w-5 h-5 text-indigo-400" />,
  //   copy: true,
  // },
  {
    label: "Twitter",
    value: "MasoomSingh08",
    icon: <Twitter className="w-5 h-5 text-white" />,
    link: "https://x.com/MasoomSingh08",
  },
 
];

export default function ConnectWithMe() {
  const [form, setForm] = useState({
  name: "",
  email: "",
  message: "",
});
const [loading, setLoading] = useState(false);
const [sent, setSent] = useState(false);
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    await emailjs.send(
      "service_o2q9ejs",
      "template_ym8gnap",
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      "WvYZJeMQSDwXK8KH3"
    );

    setSent(true);
    setForm({ name: "", email: "", message: "" });
  } catch (error) {
    alert("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="relative z-20 py-32 px-6">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
            Connect With Me
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-400 to-white" />
          </div>
        </div>

        {/* Content */}
        
          {/* Left text */}
          
            <h3 className="text-xl font-semibold mb-10 text-white">Get in touch</h3>
          

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contacts.map((item) => (
              <motion.div
              id = "contact"
                key={item.label}
                whileHover={{ y: -6 }}
                className="
                  flex items-center justify-between
                  rounded-2xl
                  bg-white/5
                  backdrop-blur-xl
                  border border-white/10
                  p-5
                "
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-black/40 border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{item.label}</p>
                    <p className="text-sm font-medium text-white truncate max-w-[140px]">
                      {item.value}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      className="p-2 rounded-lg text-white bg-black/40 border border-white/10 hover:border-purple-400/40"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {item.copy && (
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(item.value)
                      }
                      className="p-2 rounded-lg text-white bg-black/40 border border-white/10 hover:border-purple-400/40"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
       
      </div>
      {/* Quick Message */}
<div className="max-w-6xl mx-auto mt-24">
  <h3 className="text-2xl font-semibold mb-8 text-white">
    Quick message
  </h3>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="
      rounded-3xl
      bg-white/5
      backdrop-blur-xl
      border border-white/10
      p-8 md:p-10
    "
  >
    <form className="space-y-6" onSubmit={handleSubmit}>


      {/* Name */}
      <div>
        <label className="block text-sm text-gray-300 mb-2">
          Name
        </label>
        <input
        name="name"
  value={form.name}
  onChange={handleChange}
  required
          type="text"
          placeholder="Your name"
          className="
            w-full
            rounded-xl
            bg-black/40
            border border-white/10
            px-4 py-3
            text-sm text-white
            placeholder-gray-500
            focus:outline-none
            focus:border-purple-400/40
          "
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm text-gray-300 mb-2">
          Email
        </label>
        <input
         name="email"
  value={form.email}
  onChange={handleChange}
  required
          type="email"
          placeholder="you@example.com"
          className="
            w-full
            rounded-xl
            bg-black/40
            border border-white/10
            px-4 py-3
            text-sm text-white
            placeholder-gray-500
            focus:outline-none
            focus:border-purple-400/40
          "
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm text-gray-300 mb-2">
          Message
        </label>
        <textarea
         name="message"
  value={form.message}
  onChange={handleChange}
  required
          rows={5}
          placeholder="Tell me about your idea..."
          className="
            w-full
            rounded-xl
            bg-black/40
            border border-white/10
            px-4 py-3
            text-sm text-white
            placeholder-gray-500
            focus:outline-none
            focus:border-purple-400/40
            resize-none
          "
        />
      </div>

      {/* Button */}
      <motion.button
  type="submit"
  disabled={loading}
  whileHover={{ y: -2 }}
  whileTap={{ scale: 0.97 }}
  className="
    inline-flex
    items-center
    justify-center
    rounded-xl
    px-6 py-3
    text-sm font-medium
    bg-gradient-to-r from-purple-400 to-white
    text-black
    shadow-lg
    shadow-purple-500/20
    disabled:opacity-60
  "
>
  {loading ? "Sending..." : "Send Message"}
</motion.button>
{sent && (
  <p className="text-green-400 text-sm mt-4">
     Message sent successfully!
  </p>
)}


    </form>
  </motion.div>
</div>

    </section>
  );
}
