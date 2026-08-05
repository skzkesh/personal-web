import { motion } from "framer-motion";
import { Github } from "lucide-react";

type ProjectCardProp = {
  title: string;
  skills: string[];
  description: string;
  index: number;
  image: string;
  url: string;
  textColor?: string; // Optional custom text color class (e.g. "text-white", "text-emerald-200")
};

export const ProjectCard = ({
  title,
  skills,
  description,
  index,
  image,
  url,
  textColor = "text-white", // Default fallback
}: ProjectCardProp) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-[#041c1a] rounded-2xl overflow-hidden border border-[#041c1a] transition-all duration-300 group relative h-72 cursor-pointer"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Dark overlay backdrop on hover */}
      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Text Overlay Content */}
      <div
        className={`absolute inset-0 p-5 flex flex-col justify-end opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${textColor}`}
      >
        <div className="flex flex-wrap gap-1.5 mb-3">
          {skills.map((skill, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800/50"
            >
              {skill}
            </span>
          ))}
        </div>

        <h3 className="text-lg font-bold mb-2 leading-snug">{title}</h3>
        <p className="text-sm opacity-80 leading-relaxed line-clamp-3">
          {description}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            window.open(url, "_blank");
          }}
          className="flex mt-4 items-center gap-2 text-sm font-medium hover:opacity-75 transition-opacity w-fit"
        >
          <Github size={18} className="currentColor" />
          <span>Code</span>
        </button>
      </div>
    </motion.div>
  );
};