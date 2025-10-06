
import React from 'react';
import { motion } from "framer-motion";

export default function AboutPage() {
  const artist = {
    name: "3THVN",
    bio_intro: "3THVN is an electronic music producer and artist who sees sound as architecture.",
    bio_main: "Each track is a new world, built from the ground up with ethereal synths, fractured vocal samples, and seismic basslines. The project was born not in a studio, but in the quiet hours of a city that never sleeps, finding rhythm in the chaos and melody in the noise. It's music for the journey, not the destination—for late-night drives and introspective dawns.",
    profile_image: "https://images.unsplash.com/photo-1549421588-4447b407a169?w=800",
  };

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  return (
    <div className="min-h-screen overflow-hidden pt-32 md:pt-40 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-extrabold uppercase mb-20 text-center"
        >
          The Architect
        </motion.h1>

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="aspect-square relative rounded-3xl overflow-hidden hyper-glass">
              <img src={artist.profile_image} alt="3THVN" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <div className="lg:col-span-3 flex flex-col justify-center">
            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={variants}
              className="text-3xl md:text-4xl font-bold mb-8"
            >
              {artist.bio_intro}
            </motion.p>
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={variants}
              className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed"
            >
              {artist.bio_main}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
