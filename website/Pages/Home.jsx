import React, { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Track } from "@/entities/Track";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

// Video source (using a placeholder from pexels)
const videoSrc = "https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4";

const FeaturedCard = ({ title, description, image, link, className }) => (
  <motion.div
    className={`relative rounded-3xl overflow-hidden hyper-glass group ${className}`}
    initial={{ opacity: 0, y: 50, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.3 }}
  >
    <Link to={link}>
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="relative h-full flex flex-col justify-end p-8 text-white">
        <h3 className="text-3xl font-bold mb-2">{title}</h3>
        <p className="text-lg text-[var(--text-secondary)]">{description}</p>
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button variant="outline" className="rounded-full bg-white/10 border-white/20 backdrop-blur-md">
            Explore <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </Link>
  </motion.div>
);

const FeaturedVideoCard = ({ className }) => (
    <motion.div
    className={`relative rounded-3xl overflow-hidden hyper-glass group ${className}`}
    initial={{ opacity: 0, y: 50, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.3 }}
  >
    <img src="https://images.unsplash.com/photo-1598387993441-a364f55142b4?w=800" alt="Featured Video" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-black/50" />
    <div className="relative h-full flex flex-col items-center justify-center text-white p-8">
        <div className="w-24 h-24 rounded-full hyper-glass flex items-center justify-center cursor-pointer transition-transform duration-300 group-hover:scale-110">
            <Play className="w-10 h-10 text-white" fill="white" />
        </div>
        <h3 className="text-3xl font-bold mt-6">Latest Music Video</h3>
        <p className="text-lg text-[var(--text-secondary)]">"Ethereal Dreams"</p>
    </div>
    </motion.div>
)

export default function HomePage() {
  const [latestTrack, setLatestTrack] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const tracks = await Track.list('-release_date', 1);
      if (tracks.length > 0) {
        setLatestTrack(tracks[0]);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={videoSrc}
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white z-20 pointer-events-none">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-6xl md:text-9xl lg:text-[10rem] tracking-tighter logo-font"
          >
            3THVN
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-lg md:text-2xl text-[var(--text-secondary)] mt-2 uppercase tracking-widest"
          >
            The Architect of Sound
          </motion.p>
        </div>
      </div>

      {/* Featured Content Grid */}
      <div className="bg-[var(--bg-dark)] py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {latestTrack && (
                    <FeaturedCard 
                        title={latestTrack.title}
                        description="Latest Release"
                        image={latestTrack.cover_art || "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800"}
                        link={createPageUrl("Music")}
                        className="lg:col-span-2 lg:h-[60vh]"
                    />
                )}
                
                <FeaturedVideoCard className="aspect-square lg:aspect-auto" />

                <FeaturedCard 
                    title="About 3THVN"
                    description="The Mind Behind the Music"
                    image="https://images.unsplash.com/photo-1549421588-4447b407a169?w=800"
                    link={createPageUrl("About")}
                    className="aspect-square lg:aspect-auto"
                />
            </div>
        </div>
      </div>
    </div>
  );
}