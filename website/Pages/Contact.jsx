import React from 'react';
import { motion } from "framer-motion";
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const contactPoints = [
    { title: "Management & Bookings", email: "mgmt@3thvn.com" },
    { title: "Press Inquiries", email: "press@3thvn.com" },
    { title: "General", email: "connect@3thvn.com" },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center pt-32 md:pt-40 px-6">
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-6xl md:text-9xl font-extrabold uppercase mb-8"
      >
        Connect
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mb-20"
      >
        For collaborations, bookings, or to share your story.
      </motion.p>

      <div className="w-full max-w-4xl space-y-10">
        {contactPoints.map((point, index) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.2, ease: "easeOut" }}
            className="border-b border-white/10 pb-10"
          >
            <div className="flex flex-col md:flex-row justify-between items-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-0">{point.title}</h2>
              <a href={`mailto:${point.email}`}>
                <Button className="hyper-glass px-8 py-6 text-lg font-bold uppercase tracking-widest hover:bg-white/10">
                  Email Now
                </Button>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}