import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";

type ActivityCardProps = {
    title: string;
    badge: string;
    badgeColor: string;
    skills: string[];
    description: string;
    accentFrom: string;
    accentTo: string;
    index: number;
}

export const ActivityCard = ({ title, badge, badgeColor, skills, description, accentFrom, accentTo, index }: ActivityCardProps) =>  {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="bg-gray-800 bg-opacity-60 rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300"
    >
      <div className={`h-1.5 bg-gradient-to-r ${accentFrom} ${accentTo}`} />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Award className={badgeColor} size={18} />
          <span className={`text-sm font-semibold ${badgeColor}`}>{badge}</span>
        </div>
        <h3 className="text-white font-bold text-base mb-3 leading-snug">{title}</h3>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {skills.map((s, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-gray-700 text-gray-300 border border-gray-600">
              {s}
            </span>
          ))}
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}