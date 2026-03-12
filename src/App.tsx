"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";
import { motion } from "framer-motion";
import { Download, Code2, Database, Palette, Globe, Github, Linkedin, SunMoon, Sun } from "lucide-react";
import { WavyBackground } from "@/components/ui/wavy-background";
import { Section } from "./components/ui/section";
import { SectionTitle } from "./components/ui/section-title";
import { TimelineItem } from "./components/ui/timeline-item";
import { ActivityCard } from "./components/ui/activity-card";
import { ProjectCard } from "./components/ui/project-card";
import { ButtonColorful } from "./components/ui/button-colorful";
import { Button } from "./components/ui/button";
import { SkillBox } from "./components/ui/skill-box";
import { ContactButton } from "./components/ui/contact-button";
import { BlurFade } from "./components/ui/blur-fade";

import myPhoto from "./assets/keshia-photo.jpeg";
import cv from "./files/POEDJIONO Keshia_CV.pdf";
import glascImage from "./assets/glasc.png"; 
import quickcashImage from "./assets/quickcash.jpg";
import interiordesignImage from "./assets/interior-design-web.jpg";
import black from "./assets/black.jpeg";

const App = () => {
  // Smooth scroll function
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden"> {/* Added overflow-x-hidden */}
      {/* Nav Bar */}
      <nav className="w-auto mx-auto px-6 py-2 fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900/40 backdrop-blur-xl rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_32px_rgba(116,242,153,0.15)] transition-all duration-500">
        <ul className="flex gap-6 text-sm md:text-base font-medium">
          <li>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="text-white/80 hover:text-[#74f299] transition-all duration-300 px-4 py-2 rounded-full block relative group"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#74f299] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a 
              href="#project" 
              onClick={(e) => scrollToSection(e, 'project')}
              className="text-white/80 hover:text-[#74f299] transition-all duration-300 px-4 py-2 rounded-full block relative group"
            >
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#74f299] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a 
              href="#experience" 
              onClick={(e) => scrollToSection(e, 'experience')}
              className="text-white/80 hover:text-[#74f299] transition-all duration-300 px-4 py-2 rounded-full block relative group"
            >
              Experiences
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#74f299] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="text-white/80 hover:text-[#74f299] transition-all duration-300 px-4 py-2 rounded-full block relative group"
            >
              Contacts
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#74f299] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Landing Screen */}
      <WavyBackground className="max-w-4xl mx-auto pb-40 flex flex-col items-center justify-center min-h-screen">
        <BlurFade delay={0.25} inView>
          <p className="text-2xl md:text-4xl lg:text-7xl font-bold tracking-tighter text-white text-center mt-20">
            Keshia Poedjiono
          </p>
        </BlurFade>
        <BlurFade delay={0.25 * 2} inView className="mt-3">
          <span className="text-base md:text-lg font-normal text-pretty tracking-tighter text-white text-center">
            Hello Everyone! Welcome to my website 👋
          </span>
        </BlurFade>
      </WavyBackground>
      
      {/* About Section */}
      <Section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>About Me</SectionTitle>
          <div className="grid md:grid-cols-5 gap-12 items-center my-14">
            <div className="md:col-span-2 relative flex justify-center">
              <div className="size-96 rounded-full flex items-center justify-center overflow-hidden relative">
                <img src={myPhoto} className="w-full h-full object-cover"/>
              </div>
            </div>
            <div className="md:col-span-3">
              <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
                Computer science student passionate about mobile development and machine learning. 
                Currently building full-stack skills through projects and hackathons, while exploring various AI tools.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                When I'm not coding, you'll find me painting, reading, and writing. These activities help me stay grounded and bring fresh perspectives to my work.
              </p>
              <ButtonColorful 
                label="Download CV"
                fileUrl={cv}
                fileName="POEDJIONO Keshia_CV.pdf"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skill" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>My Skills</SectionTitle>
          <div className="grid sm:grid-cols-4 gap-6 my-14">
            <SkillBox index={0}
              iconName="Code2"
              title="Frontend"
              skills={["React", "React Native", "Vue.js", "Next.js"]}
              backgroundColor="bg-[#1fe3b5]"
            />
            <SkillBox index={1}
              iconName="Database"
              title="Backend"
              skills={["Node.js", "Python", "PHP", "PostgreSQL", "REST APIs"]}
              backgroundColor="bg-[#12c9e5]"
            />
            <SkillBox index={2}
              iconName="Palette"
              title="Design"
              skills={["Figma", "UI/UX"]}
              backgroundColor="bg-pink-500"
            />
            <SkillBox index={3}
              iconName="Globe"
              title="DevOps"
              skills={["Git", "CI/CD"]}
              backgroundColor="bg-[#14b8a6]"
            />
          </div>
        </div>
      </Section>

      {/* Education Section */}
      <Section id="education" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionTitle>Education</SectionTitle>
          <div className="gap-6 my-14">
            <TimelineItem index={0} title="City University of Hong Kong" subtitle="B.Sc. in Computer Science (2023–2027)" location="Hong Kong">
              <p>Relevant coursework: Data Structures, Design and Analysis of Algorithms, Object-Oriented Programming, Python Programming, Managing Software Projects, Artificial Intelligence</p>
            </TimelineItem>
            <TimelineItem index={1} title="Dalhousie University" subtitle="Exchange Study (2025)" location="Canada" isLast>
              <p>Relevant coursework: Database Systems, Introduction to Software Engineering, Software Development</p>
            </TimelineItem>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="project" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Projects</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6 my-14">
            <ProjectCard index={0} title="AI-Powered Skincare Analysis App"
              skills={['React Native', 'TypeScript', 'PostgreSQL', 'Node.js']}
              description="A platform to manage skincare routines, capture and discover products, and receive personalized insights on product compatibility based on unique skin profiles."
              gradient="bg-gradient-to-br from-emerald-700 to-teal-900"
              image={glascImage}
              url="https://github.com/chritzadz/glasc_mobile.git" />
            <ProjectCard index={1} title="Quick Cash – Job Search App"
              skills={['Java', 'Firebase', 'Agile', 'CI/CD', 'JUnit']}
              description="A platform that connects people with temporary job opportunities nearby. Features include job posting, applications, filtering, and secure payment integration."
              gradient="bg-gradient-to-br from-amber-700 to-orange-900"
              image={quickcashImage}
              url="https://github.com/skzkesh/JobBoardApp.git" />
            <ProjectCard index={2} title="Binary Classification of Medical Images"
              skills={['Python', 'PyTorch', 'Scikit-learn']}
              description="Uses ResNet-18 to classify ultrasound images according to the presence of a specific medical feature with high accuracy."
              gradient="bg-gradient-to-br from-violet-700 to-indigo-900"
              image={black}
              url="https://github.com/skzkesh/binary-classification-of-medical-images.git" />
            <ProjectCard index={3} title="Interior Design Business Website"
              skills={['HTML', 'CSS', 'JavaScript']}
              description="A responsive information website for an interior design business, showcasing their portfolio, services, and contact information."
              gradient="bg-gradient-to-br from-rose-700 to-pink-900"
              image={interiordesignImage}
              url="https://github.com/skzkesh/interior-design-website.git" />
          </div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionTitle>Experience</SectionTitle>
          <div className="gap-6 my-14">
            <TimelineItem index={0} title="Mobile Application Developer"
              subtitle="ActiviKid Limited"
              date="Feb 2026 – Present" location="Hong Kong">
              <ul className="space-y-2 list-none">
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Architecting and building a gamification reward system using Vue.js with TypeScript, contributing to the full development cycle including Figma prototyping, frontend implementation, and backend integration.</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Integrated 10+ RESTful API endpoints with a PHP backend and MySQL database, optimizing data management and system efficiency.</li>
              </ul>
            </TimelineItem>
            <TimelineItem index={1} title="Data Engineer Intern"
              subtitle="Hong Kong Centre for Cerebro-Cardiovascular Health Engineering"
              date="Jul 2025 – Aug 2025" location="Hong Kong">
              <ul className="space-y-2 list-none">
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Developed a CNN regression model for device angle prediction using ResNet-18 transfer learning with Python and PyTorch</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Improved model accuracy through data augmentation strategies and hyperparameter optimization</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Designed a binary image classification model for medical imaging with ResNet-18</li>
              </ul>
            </TimelineItem>
            <TimelineItem index={2} title="Education Technology Intern"
              subtitle="SENtoR Network Limited"
              date="Jun 2024 – Aug 2024" location="Hong Kong" isLast>
              <ul className="space-y-2 list-none">
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Built an interactive English pronunciation training game utilizing Unity and C#, incorporating real-time speech recognition</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">▸</span>Integrated open-source speech-to-text Hugging Face API and core gameplay mechanics including timer systems, score tracking, and object movement</li>
              </ul>
          </TimelineItem>
          </div>
        </div>
      </Section>

      {/* Activities */}
      <Section id="activities" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Activities</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6 my-14">
            <ActivityCard index={0}
              title="AI Creative Challenge 2025 by IBM Consulting"
              badge="Top 10 Finalist"
              badgeColor="text-emerald-300"
              skills={['Public Speaking', 'Research', 'AI']}
              description="Developed and presented an innovative AI-driven solution to improve Formula 1 watching experience."
              accentFrom="from-pink-300" accentTo="to-pink-500" />
            <ActivityCard index={1}
              title="Cathay Hackathon 2025"
              badge="Top 10% of 1500+ participants"
              badgeColor="text-emerald-300"
              skills={['Public Speaking', 'Frontend Dev', 'React Native']}
              description="Developed 'ReelRoutes' to transform the in-flight entertainment experience, empowering unique and exciting travel discovery, seamlessly integrated with the Cathay app."
              accentFrom="from-pink-300" accentTo="to-pink-500" />
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="px-6">
        <WavyBackground className="mx-auto">
          <SectionTitle>Contacts</SectionTitle>
          <p className="mt-10">Thank you for visiting! Feel free to reach me out through my contacts below. </p>
          <div className="flex flex-row gap-10 justify-center my-10">
            <ContactButton
              iconName="Github"
              url="https://github.com/skzkesh" 
              index={0}
            />
            <ContactButton
              iconName="Linkedin"
              url="https://www.linkedin.com/in/keshia-poedjiono/" 
              index={0}
            />
          </div>
          <div className="flex flex-row justify-center items-center gap-2">
            <p>Have a nice day </p>
            <SunMoon size={24} />
          </div>
        </WavyBackground>
      </Section>
    </div>
  );
};

export default App;