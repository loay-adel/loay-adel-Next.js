import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaNodeJs,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaDocker,
} from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiTypescript,
  SiRedux,
  SiMongodb,
  SiPostman,
  SiMysql,
} from "react-icons/si";
const Skills = () => {
  const skills = [
    { title: "Html", icon: <FaHtml5 /> },
    { title: "CSS", icon: <FaCss3 /> },
    { title: "FaBootstrap", icon: <FaBootstrap /> },
    { title: "JS", icon: <FaJs /> },
    { title: "React", icon: <FaReact /> },
    { title: "Typescript", icon: <SiTypescript /> },
    { title: "Node.js", icon: <FaNodeJs /> },
    { title: "Nextjs", icon: <RiNextjsFill /> },
    { title: "TailwindCss", icon: <RiTailwindCssFill /> },
    { title: "Redux", icon: <SiRedux /> },
    { title: "Mongodb", icon: <SiMongodb /> },
    { title: "Github", icon: <FaGithub /> },
    { title: "Docker", icon: <FaDocker /> },
    { title: "Postman", icon: <SiPostman /> },
    { title: "SiMysql", icon: <SiMysql /> },
  ];
  return (
    <div>
      {skills.map((skill) => (
        <div key={skill.icon}>{skill.icon}</div>
      ))}
    </div>
  );
};

export default Skills;
