"use client";

import { motion } from "framer-motion";
import { ExternalLink, Copy } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { contacts } from "../data/contactData";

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
        form,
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
    <section
      id="contact"
      className="relative z-20 py-32 px-6 scroll-mt-24"
    >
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

        <h3 className="text-xl font-semibold mb-10 text-white">
          Get in touch
        </h3>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -6 }}
              className="flex items-center justify-between rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5"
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
                    onClick={() => navigator.clipboard.writeText(item.value)}
                    aria-label={`Copy ${item.label}`}
                    className="p-2 rounded-lg text-white bg-black/40 border border-white/10 hover:border-purple-400/40"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Form remains same below */}
      </div>
    </section>
  );
}
