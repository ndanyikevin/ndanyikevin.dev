import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
} as const;

export interface WorkItem {
    title: string;
    description: string;
    bgImage: string;
    link?: string;
    status?: "Live" | "In Development";
    stack?: string[];
}

export interface ServiceItem {
    icon: string;
    title: string;
    description: string;
    link: string;
}

export interface InfoItem {
    icon: string;
    iconDark: string;
    title: string;
    description: string;
}

export const workData: WorkItem[] = [
    {
        title: "Forexhighway",
        description: "Trade education, journaling & investment platform",
        bgImage: "/work-1.png",
        link: "https://forexhigway.vercel.app",
        status: "Live",
        stack: ["SolidStart", "Hono", "Drizzle ORM", "Neon PostgreSQL", "Expo"],
    },
    {
        title: "AI Trade Journal & Risk Agent",
        description: "Tool-calling LLM agent auditing trade logs & rule adherence",
        bgImage: "/work-1.png",
        link: "#contact",
        status: "In Development",
        stack: ["Python", "FastAPI", "Google GenAI SDK", "Pydantic", "PostgreSQL"],
    },
    {
        title: "Multi-Tenant Knowledge RAG",
        description: "Cited Q&A assistant with pgvector retrieval & eval benchmarks",
        bgImage: "/work-4.png",
        link: "#contact",
        status: "In Development",
        stack: ["Python", "FastAPI", "pgvector", "Embeddings", "Eval Harness"],
    },
    {
        title: "School Management System",
        description: "Multi-tenant CBC & 8-4-4 school ERP & timetabling",
        bgImage: "/work-2.png",
        link: "#contact",
        status: "In Development",
        stack: ["TanStack Start", "Hono", "Drizzle ORM", "PostgreSQL", "React Native"],
    },
    {
        title: "Brandflare Woodworks",
        description: "Custom carpentry web storefront & production ERP",
        bgImage: "/work-3.png",
        link: "https://brandflarewoodworks.com",
        status: "Live",
        stack: ["TypeScript", "Hono", "Drizzle ORM", "PostgreSQL", "Nginx"],
    },
    {
        title: "Hospital Management (HMIS)",
        description: "Multi-tenant facility & clinical operations platform",
        bgImage: "/work-4.png",
        link: "#contact",
        status: "In Development",
        stack: ["TanStack Start", "Hono", "Drizzle ORM", "Better Auth", "Neon"],
    },
];

export const serviceData: ServiceItem[] = [
    {
        icon: assets.web_icon,
        title: "Full-Stack Web Platforms",
        description:
            "End-to-end web applications and multi-tenant ERPs built with SolidStart, TanStack Start, Hono, Drizzle ORM, and PostgreSQL.",
        link: "#work",
    },
    {
        icon: assets.mobile_icon,
        title: "Cross-Platform Mobile Apps",
        description:
            "Native-feel iOS and Android apps built with React Native, Expo Router, and NativeWind connected to typed backend APIs.",
        link: "#work",
    },
    {
        icon: assets.ui_icon,
        title: "Design Systems & UI Engineering",
        description:
            "Accessible, token-driven component libraries and responsive interfaces styled with Tailwind CSS and modular SCSS.",
        link: "#work",
    },
    {
        icon: assets.graphics_icon,
        title: "Fintech & Trading Tooling",
        description:
            "Custom trade journaling dashboards, analytical portals, and MetaTrader 5 indicators engineered for clean execution.",
        link: "#work",
    },
];

export const infoList: InfoItem[] = [
    {
        icon: assets.code_icon,
        iconDark: assets.code_icon_dark,
        title: "Core Stack",
        description: "TypeScript, SolidJS, React, Hono, Drizzle ORM, PostgreSQL, Python",
    },
    {
        icon: assets.edu_icon,
        iconDark: assets.edu_icon_dark,
        title: "Background",
        description: "Full-Stack Engineer, Chief Investment Analyst & STEM Educator",
    },
    {
        icon: assets.project_icon,
        iconDark: assets.project_icon_dark,
        title: "Systems Built",
        description: "Fintech, Multi-Tenant School & Hospital ERPs, Custom Business Apps",
    },
];

export const toolsData: string[] = [
    assets.vscode,
    assets.firebase,
    assets.mongodb,
    assets.figma,
    assets.git,
];