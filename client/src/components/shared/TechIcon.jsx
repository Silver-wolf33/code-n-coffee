import { SiC } from 'react-icons/si';
// Icon names used in data/skills.js. To add one: import it, add it to ICONS.
// Brand icons: https://react-icons.github.io/react-icons/
import { Brain, CodeXml, Mail } from 'lucide-react';
import { FaCss3Alt, FaFacebookF, FaGitAlt, FaGithub, FaHtml5, FaJava, FaPhp, FaInstagram, FaJs, FaLinkedinIn, FaNodeJs, FaPython, FaReact } from 'react-icons/fa6';
import { SiCplusplus, SiExpress, SiMongodb, SiMysql, SiSqlite } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const ICONS = {
  cpp: SiCplusplus,
  javascript: FaJs,
  python: FaPython,
  html: FaHtml5,
  css: FaCss3Alt,
  react: FaReact,
  node: FaNodeJs,
  express: SiExpress,
  mysql: SiMysql,
  sqlite: SiSqlite,
  mongodb: SiMongodb,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
  ai: Brain,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  email: Mail,
  c: SiC,
  java: FaJava,
  php: FaPhp,
  instagram: FaInstagram,
};

export default function TechIcon({ name, size = 24 }) {
  const Icon = ICONS[name] ?? CodeXml;
  return <Icon size={size} aria-hidden="true" />;
}
