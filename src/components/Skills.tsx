/*
 * From Uiverse.io by MuhammadHasann - https://uiverse.io/MuhammadHasann/lucky-mouse-99
 * MIT License, Copyright (c) MuhammadHasann (Muhammad Hasan)
 *
 * From Uiverse.io by sinful_9361 - https://uiverse.io/sinful_9361/proud-kangaroo-29
 * MIT License, Copyright (c) jaykdoe, sinful_9361 (sinful)
 */
import React, { useState, useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

interface SkillBadgeItem {
  name: string;
  logo?: string;
  iconName?: keyof typeof Icons;
  brandColor: string;
}

interface SkillAreaGroup {
  id: string;
  overline: string;
  overlineKm: string;
  title: string;
  titleKm: string;
  description: string;
  descriptionKm: string;
  skills: SkillBadgeItem[];
}

const SKILL_AREAS: SkillAreaGroup[] = [
  {
    id: 'frontend-mobile',
    overline: 'FRONTEND & MOBILE',
    overlineKm: 'ផ្នែក FRONTEND និងទូរស័ព្ទ',
    title: 'WEB, MOBILE & UI/UX',
    titleKm: 'គេហទំព័រ, ទូរស័ព្ទ និង UI/UX',
    description:
      'Crafting responsive web interfaces, cross-platform mobile apps, and intuitive design systems from Figma prototypes to production.',
    descriptionKm:
      'បង្កើតគេហទំព័រទំនើប កម្មវិធីទូរស័ព្ទ និងការរចនា UI/UX ប្រកបដោយភាពទាក់ទាញ និងងាយស្រួលប្រើប្រាស់ ចាប់ពីគំរូ Figma រហូតដល់ការដាក់ឱ្យប្រើប្រាស់ផ្លូវការ។',
    skills: [
      { name: 'TypeScript', logo: `${DEVICON}/typescript/typescript-original.svg`, brandColor: '#3178C6' },
      { name: 'JavaScript', logo: `${DEVICON}/javascript/javascript-original.svg`, brandColor: '#F7DF1E' },
      { name: 'React', logo: `${DEVICON}/react/react-original.svg`, brandColor: '#61DAFB' },
      { name: 'Next.js', logo: `${DEVICON}/nextjs/nextjs-original.svg`, brandColor: '#000000' },
      { name: 'Vue.js', logo: `${DEVICON}/vuejs/vuejs-original.svg`, brandColor: '#4FC08D' },
      { name: 'React Native', logo: `${DEVICON}/react/react-original.svg`, brandColor: '#087EA4' },
      { name: 'Flutter', logo: `${DEVICON}/flutter/flutter-original.svg`, brandColor: '#02569B' },
      { name: 'Tailwind', logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg`, brandColor: '#38BDF8' },
      { name: 'Figma', logo: `${DEVICON}/figma/figma-original.svg`, brandColor: '#F24E1E' },
      { name: 'HTML5', logo: `${DEVICON}/html5/html5-original.svg`, brandColor: '#E34F26' },
      { name: 'CSS3', logo: `${DEVICON}/css3/css3-original.svg`, brandColor: '#1572B6' }
    ]
  },
  {
    id: 'backend-systems',
    overline: 'BUILD',
    overlineKm: 'ផ្នែកអភិវឌ្ឍន៍ប្រព័ន្ធ',
    title: 'FULL-STACK DEVELOPMENT',
    titleKm: 'ការអភិវឌ្ឍប្រព័ន្ធ FULL-STACK',
    description:
      'Building web apps end to end, from the interface people click on to the server architecture, APIs, and business logic behind it.',
    descriptionKm:
      'អភិវឌ្ឍប្រព័ន្ធគេហទំព័រពេញលេញទាំងមុខងារប្រើប្រាស់ ប្រព័ន្ធ Server, REST APIs និងដំណើរការអាជីវកម្មប្រកបដោយសុវត្ថិភាព និងប្រសិទ្ធភាពខ្ពស់។',
    skills: [
      { name: 'PHP', logo: `${DEVICON}/php/php-original.svg`, brandColor: '#777BB4' },
      { name: 'Laravel', logo: `${DEVICON}/laravel/laravel-original.svg`, brandColor: '#FF2D20' },
      { name: 'Node.js', logo: `${DEVICON}/nodejs/nodejs-original.svg`, brandColor: '#5FA04E' },
      { name: 'Express', logo: `${DEVICON}/express/express-original.svg`, brandColor: '#111827' },
      { name: 'Strapi.js', logo: `${DEVICON}/strapi/strapi-original.svg`, brandColor: '#4945FF' },
      { name: 'Spring Boot', logo: `${DEVICON}/spring/spring-original.svg`, brandColor: '#6DB33F' },
      { name: 'REST APIs', iconName: 'Webhook', brandColor: '#136f82' },
      { name: 'System Design', iconName: 'Network', brandColor: '#EA580C' },
      { name: 'Scrum / Agile', iconName: 'Users', brandColor: '#0284C7' }
    ]
  },
  {
    id: 'databases-tools',
    overline: 'DATA & TOOLS',
    overlineKm: 'ទិន្នន័យ និងឧបករណ៍បច្ចេកទេស',
    title: 'DATABASES, CLOUD & TOOLS',
    titleKm: 'ប្រព័ន្ធទិន្នន័យ និងឧបករណ៍',
    description:
      'The relational datastores, cloud services, and developer tooling behind shipped products: databases, hosting, containers, and version control.',
    descriptionKm:
      'ការគ្រប់គ្រងប្រព័ន្ធទិន្នន័យ (Databases) សេវាកម្ម Cloud ការដាក់ឱ្យដំណើរការគេហទំព័រ និងឧបករណ៍គ្រប់គ្រងកូដសម្រាប់គម្រោងស្តង់ដារ។',
    skills: [
      { name: 'PostgreSQL', logo: `${DEVICON}/postgresql/postgresql-original.svg`, brandColor: '#4169E1' },
      { name: 'MySQL', logo: `${DEVICON}/mysql/mysql-original.svg`, brandColor: '#00758F' },
      { name: 'MongoDB', logo: `${DEVICON}/mongodb/mongodb-original.svg`, brandColor: '#13AA52' },
      { name: 'SQL', iconName: 'Database', brandColor: '#136f82' },
      { name: 'Supabase', logo: `${DEVICON}/supabase/supabase-original.svg`, brandColor: '#3ECF8E' },
      { name: 'Firebase', logo: `${DEVICON}/firebase/firebase-plain.svg`, brandColor: '#FFCA28' },
      { name: 'Docker', logo: `${DEVICON}/docker/docker-original.svg`, brandColor: '#2496ED' },
      { name: 'Vercel', logo: `${DEVICON}/vercel/vercel-original.svg`, brandColor: '#000000' },
      { name: 'Git', logo: `${DEVICON}/git/git-original.svg`, brandColor: '#F05032' },
      { name: 'GitHub', logo: `${DEVICON}/github/github-original.svg`, brandColor: '#181717' },
      { name: 'Postman', logo: `${DEVICON}/postman/postman-original.svg`, brandColor: '#FF6C37' },
      { name: 'Vite', logo: `${DEVICON}/vitejs/vitejs-original.svg`, brandColor: '#646CFF' }
    ]
  }
];

const SkillBadgeIcon: React.FC<{ item: SkillBadgeItem }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  if (item.logo && !failed) {
    return (
      <img
        src={item.logo}
        alt={`${item.name} icon`}
        width={17}
        height={17}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-[17px] h-[17px] shrink-0 object-contain select-none relative z-10"
      />
    );
  }

  const iconKey = item.iconName || 'Sparkles';
  const FallbackIcon = (Icons[iconKey] ?? Icons.Sparkles) as React.ComponentType<LucideProps>;

  return (
    <FallbackIcon
      size={16}
      strokeWidth={2}
      color={item.brandColor}
      className="shrink-0 relative z-10"
    />
  );
};

/*
 * Uiverse.io "lucky-mouse-99" by MuhammadHasann
 * Adapted as a reusable React Skill Button with the 3 swaying hanging vine SVGs
 */
const UiverseSkillButton: React.FC<{ skill: SkillBadgeItem }> = ({ skill }) => (
  <button type="button" className="uiverse-lucky-mouse-btn">
    <SkillBadgeIcon item={skill} />
    <span className="relative z-10 whitespace-nowrap">{skill.name}</span>

    {/* Icon 1: Right Hanging Vine */}
    <div className="uiverse-lucky-mouse-icon-1" aria-hidden="true">
      <svg
        viewBox="0 0 26.3 65.33"
        style={{
          shapeRendering: 'geometricPrecision',
          textRendering: 'geometricPrecision',
          fillRule: 'evenodd',
          clipRule: 'evenodd'
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.98 52.87c0.37,-0.8 0.6,-1.74 0.67,-2.74 1.01,1.1 2.23,2.68 1.24,3.87 -0.22,0.26 -0.41,0.61 -0.59,0.97 -2.95,5.89 3.44,10.87 2.98,0.78 0.29,0.23 0.73,0.82 1.03,1.18 0.33,0.4 0.7,0.77 1,1.15 0.29,0.64 -0.09,2.68 1.77,4.91 5.42,6.5 5.67,-2.38 0.47,-4.62 -0.41,-0.18 -0.95,-0.26 -1.28,-0.54 -0.5,-0.41 -1.23,-1.37 -1.66,-1.9 0.03,-0.43 -0.17,-0.13 0.11,-0.33 4.98,1.72 8.4,-1.04 2.38,-3.16 -1.98,-0.7 -2.9,-0.36 -4.72,0.16 -0.63,-0.58 -2.38,-3.82 -2.82,-4.76 1.21,0.56 1.72,1.17 3.47,1.3 6.5,0.5 2.31,-4.21 -2.07,-4.04 -1.12,0.04 -1.62,0.37 -2.49,0.62l-1.25 -3.11c0.03,-0.26 0.01,-0.18 0.1,-0.28 1.35,0.86 1.43,1 3.25,1.45 2.35,0.15 3.91,-0.15 1.75,-2.4 -1.22,-1.27 -2.43,-2.04 -4.22,-2.23l-2.08 0.13c-0.35,-0.58 -0.99,-2.59 -1.12,-3.3l-0.01 -0.01c-0.24,-0.36 1.88,1.31 2.58,1.57 1.32,0.49 2.6,0.33 3.82,0 -0.37,-1.08 -1.17,-2.31 -2.13,-3.11 -1.79,-1.51 -3.07,-1.41 -5.22,-1.38l-0.93 -4.07c0.41,-0.57 1.41,0.9 2.82,1.36 0.96,0.31 1.94,0.41 3,0.14 2,-0.52 -2.25,-4.4 -4.53,-4.71 -0.7,-0.1 -1.23,-0.04 -1.92,-0.03 -0.46,-0.82 -0.68,-3.61 -0.92,-4.74 0.8,0.88 1.15,1.54 2.25,2.23 0.8,0.5 1.58,0.78 2.57,0.85 2.54,0.18 -0.1,-3.47 -0.87,-4.24 -1.05,-1.05 -2.34,-1.59 -4.32,-1.78l-0.33 -3.49c0.83,0.67 1.15,1.48 2.3,2.16 1.07,0.63 2.02,0.89 3.58,0.79 0.15,-1.34 -1.07,-3.39 -2.03,-4.3 -1.05,-0.99 -2.08,-1.47 -3.91,-1.68l-0.07 -3.27 0.32 -0.65c0.44,0.88 1.4,1.74 2.24,2.22 0.69,0.39 2.4,1.1 3.44,0.67 0.31,-1.92 -1.84,-4.49 -3.5,-5.29 -0.81,-0.39 -1.61,-0.41 -2.18,-0.68 -0.12,-1.28 0.27,-3.23 0.37,-4.55l-0.89 0c-0.06,1.28 -0.35,3.12 -0.34,4.31 -0.44,0.45 -0.37,0.42 -0.96,0.64 -3.88,1.49 -4.86,6.38 -3.65,7.34 1.42,-0.31 3.69,-2.14 4.16,-3.66 0.23,0.5 0.1,2.36 0.05,3.05 -1.23,0.4 -2.19,1.05 -2.92,1.82 -1.17,1.24 -2.36,4.04 -1.42,5.69 1.52,0.09 4.07,-2.49 4.49,-4.07l0.29 3.18c-2.81,0.96 -5.01,3.68 -4.18,7.43 2.06,-0.09 3.78,-2.56 4.66,-4.15 0.23,1.45 0.67,3.06 0.74,4.52 -1.26,0.93 -2.37,1.8 -2.97,3.55 -0.48,1.4 -0.49,3.72 0.19,4.55 0.59,0.71 2.06,-1.17 2.42,-1.67 1,-1.35 0.81,-1.92 1.29,-2.46l0.7 3.44c-0.49,0.45 -0.94,0.55 -1.5,1.19 -1.93,2.23 -2.14,4.33 -1.01,6.92 0.72,0.09 2.04,-1.4 2.49,-2.06 0.65,-0.95 0.79,-1.68 1.14,-2.88l0.97 2.92c-0.2,0.55 -1.84,1.32 -2.6,3.62 -0.54,1.62 -0.37,3.86 0.67,4.93 0.58,-0.09 1.85,-1.61 2.2,-2.19 0.66,-1.09 0.66,-1.64 1,-2.93l1.32 3.18c-0.23,0.72 -1.63,1.72 -1.82,4.18 -0.17,2.16 1.11,6.88 3.13,2.46zm-4.09 -16.89l0.01 0.01z"
          fill="currentColor"
        />
      </svg>
    </div>

    {/* Icon 2: Inner-Left Hanging Vine */}
    <div className="uiverse-lucky-mouse-icon-2" aria-hidden="true">
      <svg
        viewBox="0 0 11.67 37.63"
        style={{
          shapeRendering: 'geometricPrecision',
          textRendering: 'geometricPrecision',
          fillRule: 'evenodd',
          clipRule: 'evenodd'
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.63 35.26c-0.02,0.13 0.01,0.05 -0.06,0.14 -0,0 -0.08,0.07 -0.11,0.1 -0.42,0.25 -0.55,0.94 -0.23,1.4 0.68,0.95 2.66,0.91 3.75,0.21 0.2,-0.13 0.47,-0.3 0.57,-0.49 0.09,-0.02 0.04,0.03 0.11,-0.07l-1.35 -1.24c-0.78,-0.78 -1.25,-1.9 -2.07,-0.62 -0.11,0.18 -0.06,0.16 -0.22,0.26 -0.4,-0.72 -0.95,-1.79 -1.26,-2.59 0.82,0.02 1.57,-0.12 2.16,-0.45 0.49,-0.27 1.15,-0.89 1.33,-1.4 0.1,-0.06 0.02,0.01 0.06,-0.1 -0.24,-0.16 -0.87,-0.37 -1.19,-0.52 -0.4,-0.19 -0.73,-0.39 -1.09,-0.62 -0.25,-0.16 -0.85,-0.6 -1.18,-0.3 -0.35,0.32 -0.32,0.83 -0.53,1.17 -0.71,-0.3 -0.55,-0.26 -0.84,-1.22 -0.15,-0.5 -0.31,-1.12 -0.41,-1.66l0.03 -0.13c0.56,0.23 1.28,0.37 1.99,0.28 0.56,-0.07 1.33,-0.42 1.62,-0.71l0.1 -0.1c-0.74,-0.68 -1.09,-1.2 -1.65,-1.99 -1.09,-1.52 -1.2,-0.28 -1.92,0.17 -0.26,-0.79 -0.73,0.2 -0.12,-2.76 0.06,-0.3 0.19,-0.7 0.2,-0.98 0.18,0.08 0.01,-0.01 0.11,0.08 0.05,0.05 0.07,0.07 0.1,0.12 0.94,1.17 3.63,0.82 4.21,0.01 0.13,-0.02 0.06,0.03 0.1,-0.1 -1.14,-0.81 -1.91,-2.89 -2.58,-2.67 -0.29,0.09 -0.78,0.63 -0.93,0.87 -0.54,-0.48 -0.36,-0.63 -0.38,-0.81 0.01,-0.01 0.03,-0.04 0.03,-0.03 0.01,0.02 0.36,-0.35 0.45,-0.6 0.13,-0.35 0.04,-0.65 -0.05,-0.95 0.06,-0.41 0.33,-1.33 0.28,-1.71 0.22,-0.05 0.19,0.05 0.45,0.17 0.47,0.23 1.17,0.33 1.7,0.32 0.62,-0 1.74,-0.39 1.94,-0.75 0.14,-0.02 0.05,0.06 0.13,-0.09 -1.05,-1.1 -0.7,-0.64 -1.62,-1.92 -0.58,-0.81 -0.9,-1.27 -1.9,0.12 -0.44,-0.5 -0.64,-0.69 -0.66,-1.24 0.02,-0.31 0.15,-0.36 0.08,-0.73 -0.04,-0.24 -0.14,-0.41 -0.29,-0.59l-0.47 -2.54c0.09,-0.14 -0.09,-0.1 0.2,-0.05 0.06,0.01 0.19,0.05 0.3,0.07 0.54,0.09 1.47,0.01 1.95,-0.15 0.57,-0.19 1.53,-0.8 1.68,-1.18 0.16,-0.07 0.05,0.02 0.15,-0.13 -0.12,-0.15 -0.95,-0.65 -1.15,-0.8 -1.43,-1.08 -2.21,-2.77 -3.16,-0.38 -0.2,-0.1 -0.75,-0.55 -0.83,-0.74 -0.15,-0.35 -0.21,-0.81 -0.37,-1.15l-0.1 -0.25c-0.03,-0.3 -0.44,-1.33 -0.57,-1.64 -0.2,-0.51 -0.47,-1.09 -0.64,-1.6l-0.55 0c0.14,0.42 0.36,0.84 0.53,1.28 0.12,0.3 0.19,0.35 0.06,0.66l-0.21 0.52c-0.01,0.01 -0.01,0.02 -0.02,0.03 -0.06,0.1 -0.03,0.05 -0.06,0.09 -1.44,-1.03 -1.66,-0.73 -2.07,0.46 -0.16,0.46 -0.3,0.93 -0.5,1.36l-0.64 1.28c0.06,0.07 -0,0.03 0.1,0.03 0.05,0.05 0.02,0.03 0.1,0.08l0.49 0.14c0.23,0.05 0.44,0.09 0.66,0.1 0.55,0.04 0.94,-0.06 1.35,-0.19 0.54,-0.18 1.09,-0.44 1.5,-0.82 0.15,-0.14 0.24,-0.3 0.4,-0.41l0.46 1.66c0.03,0.74 -0.09,0.6 0.27,1.21 0.01,0.01 0.01,0.02 0.02,0.03 0.01,0.01 0.01,0.02 0.02,0.04l0.07 0.11c-0.02,0.22 0.19,1.01 0.24,1.29 0.09,0.46 -0.21,0.79 -0.3,1.2 -0.55,-0.23 -1.25,-1.06 -1.66,-0.23 -0.12,0.25 -0.17,0.36 -0.26,0.62 -0.33,1.01 -0.63,1.61 -1.06,2.43l0.12 0.04 0.23 0.11c0.06,0.02 0.17,0.04 0.25,0.06 0.17,0.04 0.34,0.08 0.52,0.09 0.29,0.02 0.93,0.07 1.12,-0.13 0.42,0.01 1.24,-0.49 1.51,-0.71 0.01,0.01 0.03,0 0.04,0.02l0.09 0.06c-0.04,0.29 0.02,0.41 0.03,0.7l-0.05 1.41c-0.06,1.12 -0.29,1.06 -0.76,1.69 -0.08,-0.07 -0.03,-0.01 -0.11,-0.11 -0.03,-0.03 -0.06,-0.08 -0.09,-0.11 -0.2,-0.25 -0.38,-0.54 -0.7,-0.69 -0.7,-0.32 -1.52,1.73 -2.82,2.61 0.04,0.2 -0.01,0.06 0.1,0.11 0.25,0.3 1,0.67 1.5,0.78 0.35,0.08 0.71,0.08 1.09,0.05 0.25,-0.02 0.82,-0.16 0.92,-0.13 -0.16,0.69 -0.35,1.35 -0.52,2.03 -0.25,1 -0.03,0.77 -0.98,1.53 -0.3,-0.31 -0.33,-0.77 -0.77,-1.02 -0.42,-0.25 -0.91,0.35 -1.12,0.55 -0.33,0.32 -0.58,0.6 -0.97,0.89 -0.19,0.14 -0.34,0.26 -0.53,0.4 -0.14,0.11 -0.43,0.29 -0.53,0.4 0.1,0.15 -0.02,0.06 0.15,0.13 0.09,0.22 0.35,0.38 0.54,0.52 0.22,0.16 0.43,0.29 0.69,0.39 0.43,0.17 1.32,0.31 1.87,0.23l0.23 -0.05c0.01,-0 0.03,-0.02 0.04,-0.02 0.01,-0 0.02,-0.01 0.03,-0.02 0.32,0.05 0.52,-0.18 0.79,-0.24l-0.02 0.66c0,0.77 -0.24,0.75 0.16,1.51l0.04 0.07c0,0.01 0.01,0.03 0.02,0.04 -0.05,0.35 0.18,1.03 0.24,1.4 -0.23,0.18 -0.34,0.33 -0.51,0.41 -0.75,-1.17 -0.82,-1.52 -1.92,-0.43 -0.32,0.31 -0.59,0.57 -0.95,0.86 -0.23,0.19 -0.95,0.65 -1.05,0.81l0.13 0.1c0.88,1.15 3.14,1.5 4.1,0.82 0.47,-0.34 0.54,-0.56 0.52,-1.34l0.67 1.84c0.03,0.16 0.06,0.28 0.12,0.42 0.03,0.06 0.05,0.12 0.09,0.17 0.1,0.15 0.03,0.06 0.13,0.14 -0,0.29 0.14,0.22 0.06,0.56 -0.03,0.13 -0.14,0.43 -0.19,0.53 -1.94,-1.27 -1.57,-0.02 -2.28,1.76 -0.16,0.41 -0.37,0.77 -0.53,1.2 0.09,0.08 0.01,0.03 0.15,0.03 0.29,0.33 1.66,0.28 2.36,-0.01 0.48,-0.2 0.96,-0.46 1.3,-0.82 0.15,-0.16 0.16,-0.3 0.38,-0.33 0.14,0.08 0.17,0.19 0.27,0.36z"
          fill="currentColor"
        />
      </svg>
    </div>

    {/* Icon 3: Outer-Left Hanging Vine */}
    <div className="uiverse-lucky-mouse-icon-3" aria-hidden="true">
      <svg
        viewBox="0 0 25.29 76.92"
        style={{
          shapeRendering: 'geometricPrecision',
          textRendering: 'geometricPrecision',
          fillRule: 'evenodd',
          clipRule: 'evenodd'
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.14 6.58c0.09,0.1 -0.02,0.03 0.17,0.15 0.04,0.03 0.19,0.09 0.27,0.13l0.16 0.02c0.12,0.14 0.02,0.06 0.22,0.18 0.63,0.37 1.81,0.52 2.51,0.53 0.42,-0.26 0.61,-1.58 0.55,-2.27 -0.11,-1.17 -1.02,-3.42 -2.17,-3.76 -0.84,-0.25 -1.19,0.02 -1.4,0.7 -0.03,0.1 -0.05,0.19 -0.09,0.28l-0.18 0.25c-0.18,-0.36 -0.77,-0.97 -1.2,-1.18 -0.64,-0.31 -0.36,-0.26 -0.84,-1.59l-0.75 0c0.2,0.63 0.44,1.27 0.61,1.92 0.17,0.64 0.47,1.46 0.58,2.05 -0.21,0.36 -0.43,0.5 -0.31,1.1 0.11,0.51 0.35,0.71 0.76,0.9 0.13,0.31 0.36,1.33 0.39,1.78 -0.68,0.24 -1.38,0.85 -1.62,1.43 -0.45,-0.47 -0.29,-1.59 -1.59,-1.22 -0.8,0.22 -1.09,0.8 -1.45,1.52 -0.58,1.18 -0.96,2.15 -0.6,3.58 0.04,0.17 0.13,0.4 0.19,0.55 0.11,0.29 0.09,0.34 0.35,0.44 1.74,-0.01 2.96,-0.82 4.13,-1.55 0.22,-0.13 0.65,-0.39 0.79,-0.62 0.74,-1.2 -0.74,-2.14 -1.7,-2.43 -0.01,-0.51 1.07,-0.87 1.7,-0.82 0.21,1.74 0.56,3.5 0.61,5.33 0.05,2.05 0.01,3.68 -0.08,5.71 -1.2,0.52 -0.99,0.65 -1.77,1.46 -0.39,-0.45 -0.22,-1.6 -1.59,-1.18 -0.79,0.24 -0.91,0.63 -1.42,1.55 -0.78,1.41 -0.95,2.66 -0.36,4.15 0.14,0.35 0.06,0.36 0.36,0.37 0.78,-0 1.47,-0.18 2.09,-0.43 0.51,-0.2 1.26,-0.76 1.69,-0.86 -0.18,0.3 -0.34,0.91 -0.48,1.25l-1.54 3.5c-1.75,0.08 -1.26,0.29 -2.27,0.59 0.1,-1.15 0.1,-1.69 -1.1,-1.78 -0.7,-0.05 -1.5,0.65 -1.91,0.96 -1.04,0.82 -1.93,1.81 -1.94,3.77 0.09,0.22 -0.03,0.09 0.18,0.11 0.24,0.36 1.4,0.49 1.94,0.58l0.19 -0.01 0.71 -0.01 0.08 -0.02 1.74 -0.17c0.25,0.04 0.03,-0.07 0.19,0.09l-2.62 4.74c-0.28,0.51 -0.56,1.2 -0.86,1.61 -0.44,-0.02 -0.69,-0.14 -1.18,-0.08 -0.38,0.04 -0.72,0.17 -1.08,0.22 0.1,-0.53 0.78,-1.5 -0.62,-1.96 -0.79,-0.26 -1.74,0.32 -2.33,0.6 -2.12,1.02 -2.81,3.28 -2.36,3.38 0.01,0.01 0.03,0.02 0.03,0.04l0.11 0.1c0.42,0.34 1.16,0.64 1.66,0.79 0.65,0.19 1.73,0.31 2.43,0.38 3,0.28 1.16,-2.8 1.09,-3.14 0.86,0.12 1.3,-0.05 1.81,0.56 -0.08,0.35 -0.53,1.2 -0.71,1.6 -0.74,1.61 -1.24,3.24 -1.73,4.96 -0.92,0.11 -1.11,0.44 -1.77,0.69 0.01,-1.08 0.1,-1.68 -1.14,-1.71 -0.55,-0.01 -0.8,0.17 -1.11,0.41 -1.43,1.08 -2.52,2.24 -2.53,4.15 -0,0.62 0.11,0.48 0.22,0.54 0.63,0.38 1.79,0.44 2.67,0.35 0.47,-0.05 0.97,-0.11 1.43,-0.2l0.98 -0.22c0.38,-0.08 0.14,-0.15 0.26,0.06 -0.08,0.78 -0.66,2.6 -0.56,3.29 -0.13,0.14 -0.07,0.08 -0.17,0.29 -0.06,0.13 -0.08,0.18 -0.12,0.33 -0.07,0.3 -0.02,0.6 -0.03,0.92 -0.09,0.94 -0.17,0.52 -0.78,0.94 -0.32,0.22 -0.57,0.55 -0.86,0.82 -0.29,-0.69 -0.22,-1.44 -1.39,-1.13 -0.93,0.25 -1.93,2.19 -2.03,3.16 -0.06,0.56 0.02,1.84 0.39,2.08 2,0.02 2.64,-0.6 4.08,-1.25l-0.01 0.28c-0.06,0.58 -0.22,2.09 -0.14,2.62 -0.44,0.37 -0.46,1.03 -0.12,1.49 -0.08,3.97 0.16,2.73 -0.77,3.57 -0.24,0.21 -0.37,0.4 -0.62,0.62 -0.36,-0.53 -0.09,-1.43 -1.37,-1.13 -0.98,0.23 -1.92,2.22 -2.06,3.14 -0.07,0.47 -0.07,1.79 0.41,2.09 0.86,0.04 1.94,-0.12 2.51,-0.52l0.16 -0.08c0.6,-0.17 1.39,-0.67 1.84,-0.94 0.12,0.18 0.04,0.07 0.14,0.1 -0.18,0.38 -0.31,0.07 -0.71,0.58 -0.67,0.86 0.33,1.72 0.89,2.31 0.6,0.64 1.71,1.63 2.94,1.88 0.38,-0.11 0.92,-1.2 1.04,-1.69 0.21,-0.86 0.15,-1.53 -0.05,-2.41 -0.22,-0.94 -0.24,-1.38 -1.01,-1.81 -0.93,-0.52 -1.19,0.28 -1.59,0.76 -0.21,-0.33 -0.33,-0.79 -0.58,-1.12 -0.48,-0.62 -0.48,-0.13 -0.5,-1.22 -0.02,-1.09 0.05,-2.25 0.01,-3.32 0.37,0.22 0.89,0.86 1.37,1.21 0.51,0.37 1.05,0.65 1.76,0.82 0.32,-0.02 0.92,-1.21 1.04,-1.68 0.22,-0.87 0.15,-1.53 -0.04,-2.41 -0.19,-0.86 -0.3,-1.41 -0.96,-1.79 -1.06,-0.6 -1.26,0.38 -1.71,0.74 -0.22,-0.8 -0.65,-1.34 -1.19,-1.71l0.5 -4.35 0.38 0.28c0.23,0.25 0.6,0.67 0.87,0.82 0.07,0.1 0.05,0.1 0.19,0.21 0.18,0.23 0.66,0.57 0.92,0.6 0.1,0.13 -0.01,0.03 0.16,0.16 0.08,0.06 0.1,0.07 0.18,0.11 0.14,0.07 0.26,0.1 0.44,0.15l0.45 0.17c0.35,0.08 0.75,-0.74 0.91,-1.05 0.21,-0.4 0.41,-1.07 0.43,-1.57 -0,-0.28 0.04,-0.67 -0.1,-0.85l0.03 -0.17c-0,-0.04 -0.01,-0.13 -0.01,-0.15 -0.05,-0.13 -0.03,-0.1 -0.09,-0.17 0.06,-0.51 -0.25,-1.75 -0.94,-2.22 -1.11,-0.74 -1.37,0.09 -1.86,0.69l-0.12 -0.2c-0.28,-0.56 -0.41,-1.06 -1,-1.45 0.04,-1.21 1.29,-5.03 1.31,-5.65 0.07,0.06 0.05,0.04 0.12,0.13 0.63,0.83 0.41,0.6 1.22,1.38 0.76,0.74 1.67,1.73 2.95,1.92 0.28,0.13 0.55,-0.41 0.69,-0.64 0.21,-0.34 0.36,-0.64 0.47,-1.02 0.36,-1.24 0.14,-3.92 -1.03,-4.6 -1.23,-0.72 -1.67,0.89 -1.75,0.72 -0.01,-0.01 -0.03,0.02 -0.04,0.03 -0.19,-0.33 -0.3,-0.68 -0.49,-1 -0.22,-0.38 -0.47,-0.51 -0.68,-0.79 0.39,-1.04 1.05,-2.29 1.59,-3.3 0.57,-1.06 1.2,-2.15 1.7,-3.17 1.43,-0.02 1.51,0.55 1.8,0.6 -0.1,0.19 -0.02,0.07 -0.16,0.2 -0.01,0.01 -0.21,0.13 -0.23,0.15 -0.8,0.47 -1.8,0.96 -1.37,2.09 0.14,0.37 0.42,0.53 0.75,0.73 1.23,0.73 2.46,1.53 4.32,1.53 0.28,-0.08 0.25,-0.15 0.35,-0.44 0.22,-0.63 0.33,-1.22 0.26,-1.93 -0.11,-1.05 -1.06,-3.33 -2.21,-3.65 -1.31,-0.37 -1.17,0.6 -1.56,1.21l-0.2 -0.19c-0.84,-0.96 -0.61,-0.56 -1.27,-1.09 0.16,-0.47 0.7,-1.32 0.98,-1.82 1.05,-1.91 1.94,-3.59 2.84,-5.61 0.73,0.01 1.23,0.31 1.57,0.68 -0.26,0.25 -1.37,0.7 -1.67,1.19 -0.51,0.8 -0.07,1.45 0.63,1.87 1.15,0.7 2.56,1.58 4.34,1.55 0.33,-0.09 0.46,-0.67 0.52,-0.98 0.28,-1.4 -0.01,-2.34 -0.66,-3.5 -0.49,-0.87 -0.67,-1.3 -1.44,-1.54 -1.15,-0.36 -1.27,0.44 -1.56,1.23 -0.65,-0.55 0.03,-0.23 -1.38,-1.25 0.22,-0.6 1.08,-2.59 1.06,-3.14 0.38,-0.35 0.52,-0.78 0.43,-1.4 0.22,-0.75 0.67,-4.16 0.53,-5 0.32,0.09 0.75,0.4 1.06,0.57 0.35,0.2 0.71,0.39 1.06,0.57 0.73,0.38 1.61,0.62 2.65,0.61 0.58,-0.21 0.64,-1.82 0.61,-2.32 -0.04,-0.79 -0.45,-1.64 -0.77,-2.19 -0.39,-0.68 -0.64,-1.3 -1.45,-1.52 -1.33,-0.36 -1.16,0.63 -1.55,1.24 -0.67,-0.66 -0.61,-0.87 -1.64,-1.37 -0.06,-2.55 -0.87,-5.97 -0.9,-6.74l0.15 -0.03 0.01 -0.03z"
          fill="currentColor"
        />
      </svg>
    </div>
  </button>
);

export const Skills: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState<boolean>(false);
  const { lang, t } = useLanguage();

  // Trigger top-to-bottom light curtain reveal whenever the Skills grid enters the viewport
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh * 0.88 && rect.bottom > 80) {
        setIsInView(true);
      } else if (rect.top >= vh || rect.bottom <= 0) {
        // Reset when scrolled completely away so the user sees the smooth reveal again on next scroll
        setIsInView(false);
      }
    };

    checkVisible();
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    };
  }, []);

  return (
    <section
      id="skills"
      className="uiverse-proud-kangaroo-container relative w-full text-white border-b border-white/10 px-6 sm:px-12 lg:px-16 py-16 sm:py-24 overflow-hidden select-none"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      {/* =========================================================================
          1. UIVERSE.IO "proud-kangaroo-29" 3-LAYER ANIMATED STARFIELD BACKGROUND
         ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="uiverse-proud-kangaroo-stars" />
        <div className="uiverse-proud-kangaroo-stars2" />
        <div className="uiverse-proud-kangaroo-stars3" />
      </div>

      <div className="relative z-10 w-full max-w-[1320px] mx-auto">
        {/* =======================================================================
            2. TOP SECTION HEADER BANNER
           ======================================================================= */}
        <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 px-1 sm:px-2 mb-7 sm:mb-12">
          <h2
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
            className={`${
              lang === 'km'
                ? 'text-[30px] sm:text-[46px] lg:text-[58px] leading-[1.45]'
                : 'text-[42px] sm:text-[70px] lg:text-[88px] leading-[0.9]'
            } font-black tracking-[0.01em] text-white uppercase drop-shadow-[0_4px_20px_rgba(255,255,255,0.15)]`}
          >
            {t('SKILLS', 'ជំនាញបច្ចេកទេស')}
          </h2>

          <div className="flex flex-col sm:items-end text-left sm:text-right pb-1">
            <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#fec195] uppercase">
              {t('WHAT I WORK WITH', 'បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់')}
            </span>
            <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.14em] text-white/60 uppercase mt-0.5">
              {t('3 AREAS', '៣ ផ្នែកសំខាន់ៗ')}
            </span>
          </div>
        </div>

        {/* =======================================================================
            3. THREE-COLUMN RETICLE-FRAMED SKILL AREAS GRID
               (120fps Hardware-Composited CSS translate3d Top-to-Down Light Curtain)
           ======================================================================= */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-7 items-stretch"
        >
          {SKILL_AREAS.map((area, idx) => (
            <div
              key={area.id}
              className="skill-card-gpu-container relative flex flex-col justify-start px-6 sm:px-7 py-7 sm:py-8 bg-white/[0.03] overflow-hidden"
            >
              {/* 4 Outer Precision Corner Reticle L-Brackets (⌜  ⌝  ⌞  ⌟) — Always visible */}
              <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-white/55 pointer-events-none z-40" />
              <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-white/55 pointer-events-none z-40" />
              <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[1.5px] border-l-[1.5px] border-white/55 pointer-events-none z-40" />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[1.5px] border-r-[1.5px] border-white/55 pointer-events-none z-40" />

              {/* STATIC PRE-RENDERED CARD CONTENT (Zero JS re-render or opacity repaint during sweep) */}
              <div className="relative z-10 flex flex-col justify-start h-full">
                {/* Small Tracked Warm Peach/Gold Overline */}
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#fec195] uppercase mb-2">
                  {t(area.overline, area.overlineKm)}
                </span>

                {/* Bold Condensed White Column Headline */}
                <h3
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                  className={`${
                    lang === 'km'
                      ? 'text-[22px] sm:text-[25px] leading-[1.55]'
                      : 'text-[32px] sm:text-[36px] leading-[0.98]'
                  } font-black tracking-[0.02em] text-white uppercase mb-3`}
                >
                  {t(area.title, area.titleKm)}
                </h3>

                {/* 3-Line Light Narrative Paragraph */}
                <p className="text-[14.5px] text-white/70 leading-[1.62] font-normal mb-6">
                  {t(area.description, area.descriptionKm)}
                </p>

                {/* Uiverse "lucky-mouse-99" Skill Buttons Grid */}
                <div className="flex flex-wrap items-center gap-3">
                  {area.skills.map((skill) => (
                    <UiverseSkillButton key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>

              {/* =================================================================
                  PURE CSS GPU COMPOSITED TOP-TO-DOWN LIGHT CURTAIN
                  Zero box-shadow blur, zero backdrop-filter, zero JS RAF loop.
                 ================================================================= */}
              <div
                className={`skill-card-shutter-curtain ${isInView ? 'is-open' : ''}`}
                style={{ transitionDelay: isInView ? `${idx * 180}ms` : '0ms' }}
                aria-hidden="true"
              >
                <div className="skill-card-shutter-beam" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
