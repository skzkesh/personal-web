import { motion } from "framer-motion";
import * as Icons from "lucide-react";

// Create a type that only includes the icon components
type IconComponent = React.ForwardRefExoticComponent<Omit<Icons.LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;

// Create a type for valid icon names (excludes utility functions)
type ValidIconNames = {
  [K in keyof typeof Icons]: (typeof Icons[K]) extends IconComponent ? K : never;
}[keyof typeof Icons];

type SkillBoxProp = {
    iconName: ValidIconNames;  // Use the filtered type
    title: string;
    skills: string[];
    backgroundColor: string;
    index: number;
}

export const SkillBox = ({iconName, title, skills, backgroundColor, index}: SkillBoxProp) => {
  const Icon = Icons[iconName] as IconComponent;  // Type assertion

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-gray-800 bg-opacity-60 rounded-xl overflow-hidden border border-gray-700 hover:border-emerald-500 transition-all duration-300 group flex flex-col"
    >
      <div className="p-8 flex flex-col flex-1">
        <div className={`p-3 rounded-lg w-fit mb-3 ${backgroundColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-base font-bold text-white mb-3 leading-snug">{title}</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {skills.map((skill, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-300">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}