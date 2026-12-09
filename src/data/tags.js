import Quarkus from "../icons/Quarkus.astro";
import Express from "../icons/Express.astro";
import Mui from "../icons/Mui.astro";
import Css from "../icons/Css.astro";
import Html from "../icons/Html.astro";
import JavaScript from "../icons/JavaScript.astro";
import Java from "../icons/Java.astro";
import Json from "../icons/Json.astro";
import Spring from "../icons/Spring.astro";
import Tailwind from "../icons/Tailwind.astro";
import React from "../icons/React.astro";
import AstroIcon from "../icons/AstroIcon.astro";
import Bootstrap from "../icons/Bootstrap.astro";
import Typescript from "../icons/Typescript.astro";
import MySql from "../icons/MySql.astro";
import Docker from "../icons/Docker.astro";
import NextJS from "../icons/NextJS.astro";
import VSCode from "../icons/VSCode.astro";
import Angular from "../icons/Angular.astro";
import Python from "../icons/Python.astro";
import Flask from "../icons/Flask.astro";
import Supabase from "../icons/Supabase.astro";
import PostgreSQL from "../icons/PostgreSQL.astro";
import Vue from "../icons/Vue.astro";
import Shadcn from "@/icons/Shadcn.astro";

import AngularJS from "../icons/AngularJS.svg";
import RestApi from "../icons/RestApi.svg";
import Flyway from "../icons/Flyway.svg";
import Git from "../icons/Git.svg";
import GitLab from "../icons/GitLab.svg";
import Github from "../icons/Github.astro";
import Postman from "../icons/Postman.svg";
import DBeaver from "../icons/DBeaver.svg";
import Eclipse from "../icons/Eclipse.svg";
import Linux from "../icons/Linux.svg";
import ClaudeCode from "../icons/ClaudeCode.svg";
import Codex from "../icons/Codex.svg";
import T3 from "../icons/T3.svg";
import AgentSkills from "../icons/AgentSkills.svg";
import Hooks from "../icons/Hooks.svg";

const TAGS = {
  ASTRO: {
    name: "Astro",
    class: "bg-[#171b24] text-white",
    icon: AstroIcon,
  },
  BOOTSTRAP: {
    name: "Bootstrap",
    class: "bg-[#3c0975] text-white",
    icon: Bootstrap,
  },
  CSS: {
    name: "CSS",
    class: "bg-[#175875] text-white",
    icon: Css,
  },
  DOCKER: {
    name: "Docker",
    class: "bg-[#123375] text-white",
    icon: Docker,
  },
  EXPRESS: {
    name: "Express",
    class: "bg-[#222222] text-white",
    icon: Express,
  },
  HTML: {
    name: "HTML",
    class: "bg-[#752c14] text-white",
    icon: Html,
  },
  JAVA: {
    name: "Java",
    class: "bg-[#751a1b] text-white",
    icon: Java,
  },
  JS: {
    name: "JavaScript",
    class: "bg-[#756619] text-white",
    icon: JavaScript,
  },
  JSON: {
    name: "JSON",
    class: "bg-[#4e1475] text-white",
    icon: Json,
  },
  MUI: {
    name: "Material UI",
    class: "bg-[#033c75] text-white",
    icon: Mui,
  },
  MYSQL: {
    name: "MySQL",
    class: "bg-[#015175] text-white",
    icon: MySql,
  },
  NEXTJS: {
    name: "Next.js",
    class: "bg-[#000] border-x border-neutral-700 text-white",
    icon: NextJS,
  },
  QUARKUS: {
    name: "Quarkus",
    class: "bg-[#0d1c2c] text-white",
    icon: Quarkus,
  },
  REACT: {
    name: "React",
    class: "bg-[#23272f] text-white",
    icon: React,
  },
  SPRING: {
    name: "Spring",
    class: "bg-[#46751d] text-white",
    icon: Spring,
  },
  TAILWIND: {
    name: "Tailwind CSS",
    class: "bg-[#146275] text-white",
    icon: Tailwind,
  },
  TYPESCRIPT: {
    name: "TypeScript",
    class: "bg-[#1d4775] text-white",
    icon: Typescript,
  },
  VSCODE: {
    name: "Visual Studio Code",
    class: "bg-[#004675] text-white",
    icon: VSCode,
  },
  ANGULAR: {
    name: "Angular",
    class: "bg-[#75001a] text-white",
    icon: Angular,
  },
  PYTHON: {
    name: "Python",
    class: "bg-[#1f4361] text-white",
    icon: Python,
  },
  FLASK: {
    name: "Flask",
    class: "bg-[#1d4775] text-white",
    icon: Flask,
  },
  SUPABASE: {
    name: "Supabase",
    class: "bg-[#1e1d23] text-white",
    icon: Supabase,
  },
  POSTGRESQL: {
    name: "PostgreSQL",
    class: "bg-[#20415c] text-white",
    icon: PostgreSQL,
  },
  VUE: {
    name: "Vue",
    class: "bg-[#2f7354] text-white",
    icon: Vue,
  },
  SHADCN: {
    name: "shadcn/ui",
    class: "bg-[#000] border-x border-neutral-700 text-white",
    icon: Shadcn,
  },
  ANGULARJS: {
    name: "AngularJS",
    class: "bg-[#692331] text-white",
    icon: AngularJS,
  },
  REST: {
    name: "APIs REST",
    class: "bg-[#15565e] text-white",
    icon: RestApi,
  },
  FLYWAY: {
    name: "Flyway",
    class: "bg-[#8c2633] text-white",
    icon: Flyway,
  },
  GIT: {
    name: "Git",
    class: "bg-[#492a27] text-white",
    icon: Git,
  },
  GITLAB: {
    name: "GitLab",
    class: "bg-[#4a2941] text-white",
    icon: GitLab,
  },
  GITHUB: {
    name: "GitHub",
    class: "bg-[#24292f] text-white",
    icon: Github,
  },
  POSTMAN: {
    name: "Postman",
    class: "bg-[#542c24] text-white",
    icon: Postman,
  },
  DBEAVER: {
    name: "DBeaver",
    class: "bg-[#465368] text-white",
    icon: DBeaver,
  },
  ECLIPSE: {
    name: "Eclipse",
    class: "bg-[#433465] text-white",
    icon: Eclipse,
  },
  LINUX: {
    name: "Linux",
    class: "bg-[#40404c] text-white",
    icon: Linux,
  },
  CLAUDE_CODE: {
    name: "Claude Code",
    class: "bg-[#4b2c27] text-white",
    icon: ClaudeCode,
  },
  CODEX: {
    name: "Codex",
    class: "bg-[#26394c] text-white",
    icon: Codex,
  },
  T3: {
    name: "T3 Code",
    class: "bg-[#4d325e] text-white",
    icon: T3,
  },
  AGENT_SKILLS: {
    name: "Agent Skills",
    class: "bg-[#54457a] text-white",
    icon: AgentSkills,
  },
  HOOKS: {
    name: "Hooks",
    class: "bg-[#23544f] text-white",
    icon: Hooks,
  },
};

export default TAGS;
