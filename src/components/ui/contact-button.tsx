import { motion } from "framer-motion";
import * as Icons from "lucide-react";

// Create a type that only includes the icon components
type IconComponent = React.ForwardRefExoticComponent<Omit<Icons.LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;

// Create a type for valid icon names (excludes utility functions)
type ValidIconNames = {
  [K in keyof typeof Icons]: (typeof Icons[K]) extends IconComponent ? K : never;
}[keyof typeof Icons];

type ContactButtonProp = {
    iconName: ValidIconNames;  // Use the filtered type
    url: string;
    index: number;  // Added missing index prop
}

export const ContactButton = ({iconName, url, index}: ContactButtonProp) => {  // Fixed component name
  const Icon = Icons[iconName] as IconComponent;  // Type assertion

  return (
    <motion.a  // Changed from div to a for better semantics
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="w-20 h-20 bg-gray-800 bg-opacity-60 rounded-full border border-gray-700 hover:border-emerald-500 transition-all duration-300 group flex items-center justify-center"  // Fixed classes
    > 
      <button 
        onClick={() => window.open(url, '_blank')}
    >
        <Icon className="w-8 h-8 text-white group-hover:text-emerald-400 transition-colors duration-300" />  
    </button>
    </motion.a>
  );
};