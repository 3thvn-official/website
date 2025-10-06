import React, { useState, useEffect } from "react";
import { Track } from "@/entities/Track";
import { motion } from "framer-motion";

const MusicCard = ({ track, index }) => {
  return (
    <motion.div 
      className="relative aspect-[3/4] w-full snap-center"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 rounded-3xl overflow-hidden group">
        <img 
          src={track.cover_art || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600"}
          alt={track.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 p-8 text-white">
        <h3 className="text-3xl font-bold">{track.title}</h3>
        <p className="text-lg text-gray-300">{track.album}</p>
      </div>
    </motion.div>
  );
};

export default function MusicPage() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTracks = async () => {
      try {
        const data = await Track.list('-release_date');
        setTracks(data);
      } catch (error) {
        console.error("Error loading tracks:", error);
      } finally {
        setLoading(false);
      }
    };
    loadTracks();
  }, []);

  return (
    <div className="min-h-screen pt-32 md:pt-40">
      <div className="text-center px-6 mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-extrabold uppercase"
        >
          Discography
        </motion.h1>
      </div>
      
      {loading ? (
        <div className="h-[50vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white/20 border-t-[var(--brand-purple)] rounded-full animate-spin" />
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-10">
          <div className="flex flex-nowrap gap-6 md:gap-10 px-6 md:px-20 w-max">
            {tracks.map((track, index) => (
              <div key={track.id} className="w-[60vw] md:w-[30vw] max-w-sm">
                <MusicCard track={track} index={index} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}