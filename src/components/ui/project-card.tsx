import { motion } from "framer-motion";
import { Github } from "lucide-react";

type ProjectCardProp = {
    title: string;
    skills: string[];
    description: string;
    gradient: string;
    index: number;
    image: string;
    url: string;
}

export const ProjectCard = ({ title, skills, description, gradient, index, image, url }: ProjectCardProp) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-[#041c1a] bg-opacity-60 rounded-2xl overflow-hidden border border-[#041c1a] hover:border-emerald-500 transition-all duration-300 group flex flex-col relative"
    >
      {/* Image section */}
      <div className="h-64 relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-10 transition-all duration-500" />
        
        {/* Gradient from image to content */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#041c1a] to-transparent" />
      </div>
      
      <div className="p-5 flex flex-col flex-1 relative">
        {/* Optional: Gradient from content to image (top of content) */}
        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-[#041c1a] to-transparent pointer-events-none" />
        
        <div className="flex flex-wrap gap-1.5 mb-3">
          {skills.map((skill, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-300">
              {skill}
            </span>
          ))}
        </div>
        <h3 className="text-base font-bold text-white mb-3 leading-snug">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed flex-1">{description}</p>
        <button 
            onClick={() => window.open(url, '_blank')}
            className="flex mt-4 items-center gap-2" >
            <Github size={18} color="white"/>
            <p>Code</p>
        </button>
      </div>
    </motion.div>
  );
};