import { motion } from 'framer-motion';

type TimelineItemProps = {
  title: string;
  subtitle: string;
  date?: string;
  location: string;
  children: React.ReactNode;
  isLast?: boolean;
  index: number;
};

import {
  Github, Linkedin, Download, Menu, X,
  Code, Award, Mail, ArrowDown, Monitor,
  Brain, Paintbrush, BookOpen, MapPin, Calendar
} from 'lucide-react';

export const TimelineItem = ({ title, subtitle, date, location, children, isLast, index }: TimelineItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-10 pb-10 last:pb-0"
    >
      {!isLast && (
        <div className="absolute left-3.5 top-4 bottom-0 w-px bg-gradient-to-b from-[#5f7470] to-[#5f7470]" />
      )}
      <div className="absolute left-0 top-1.5 w-7 h-7 rounded-full bg-[#e0e2db] border-2 border-[#5f7470] flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#5f7470]" />
      </div>
      <div className="bg-[#5f7470] bg-opacity-60 rounded-xl p-5 border-[#e0e2db] hover:border-[#5f7470] border transition-colors ml-2">
        <h4 className="text-white font-bold text-base">{title}</h4>
        <p className="text-white font-medium text-sm mt-1">{subtitle}</p>
        <div className="flex flex-wrap gap-3 mt-2">
          {date && (
            <span className="flex items-center gap-1.5 text-[#e0e2db] text-xs">
              <Calendar size={12} /> {date}
            </span>
          )}
          {location && (
            <span className="flex items-center gap-1.5 text-[#e0e2db] text-xs">
              <MapPin size={12} /> {location}
            </span>
          )}
        </div>
        <div className="text-white text-sm mt-3 leading-relaxed">{children}</div>
      </div>
    </motion.div>
  );
}