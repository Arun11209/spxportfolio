// Central icon registry — data files reference icons by string key so
// they stay framework-agnostic; components resolve the key here.
import {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFileExcel,
  FaChartPie, FaLinkedin, FaInstagram, FaFacebook,
} from "react-icons/fa";
import {
  SiPython, SiJavascript, SiExpress, SiTailwindcss, SiJupyter,
  SiGooglecolab, SiGoogleads,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import {
  FiSearch, FiFileText, FiKey, FiEdit3, FiShare2, FiCalendar,
} from "react-icons/fi";

export const iconMap = {
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFileExcel,
  FaChartPie, FaLinkedin, FaInstagram, FaFacebook,
  SiPython, SiJavascript, SiExpress, SiTailwindcss, SiJupyter,
  SiGooglecolab, SiGoogleads,
  TbSql, VscVscode,
  FiSearch, FiFileText, FiKey, FiEdit3, FiShare2, FiCalendar,
};

export function Icon({ name, className }) {
  const Cmp = iconMap[name];
  if (!Cmp) return null;
  return <Cmp className={className} aria-hidden="true" />;
}
