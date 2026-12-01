import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
    SiCplusplus, SiC, SiCmake, SiLuau, SiVulkan, SiOpengl, SiNvidia,
    SiTypescript, SiReact, SiVite, SiNextdotjs, SiBun, SiDart, SiFlutter,
    SiPython, SiGnubash, SiGithubactions, SiPostgresql, SiSqlite,
    SiFirebase, SiCloudflare, SiGithub, SiForgejo, SiDocker,
} from "react-icons/si";
import { FaCode } from "react-icons/fa6";
import { useJson } from "../../hooks/useJson";
import "./stack.css";

type StackGroup = { name: string; items: { name: string }[] };

const TECH: Record<string, [IconType, string]> = {
    "C++": [SiCplusplus, "#659ad2"],
    "C": [SiC, "#a8b9cc"],
    "CMake": [SiCmake, "#4f9de0"],
    "Luau": [SiLuau, "#00a2ff"],
    "Vulkan": [SiVulkan, "#e0484d"],
    "OpenGL": [SiOpengl, "#6b9fc4"],
    "NVRHI": [SiNvidia, "#76b900"],
    "TypeScript": [SiTypescript, "#3b8eea"],
    "React": [SiReact, "#61dafb"],
    "Vite": [SiVite, "#9d7bff"],
    "Next.js": [SiNextdotjs, "#ffffff"],
    "Bun": [SiBun, "#fbf0df"],
    "Dart": [SiDart, "#40c4d0"],
    "Flutter": [SiFlutter, "#54c5f8"],
    "Python": [SiPython, "#ffd43b"],
    "Bash": [SiGnubash, "#89e051"],
    "GitHub Actions": [SiGithubactions, "#4b9fff"],
    "PostgreSQL": [SiPostgresql, "#699eca"],
    "SQLite": [SiSqlite, "#5fb4e5"],
    "Firebase": [SiFirebase, "#ffa000"],
    "Cloudflare": [SiCloudflare, "#f6821f"],
    "GitHub": [SiGithub, "#ffffff"],
    "Forgejo": [SiForgejo, "#ff7043"],
    "Docker": [SiDocker, "#2496ed"],
};

const FALLBACK: [IconType, string] = [FaCode, "#b4b4b4"];

export function Stack() {
    const { data } = useJson<{ stacks: StackGroup[] }>("content.json");

    if (!data) return null;

    return (
        <section className="stack">
            <h2>Stack</h2>

            <div className="stack__grid">
                {data.stacks.map((group) => (
                    <article className="stack__group" key={group.name}>
                        <h3>{group.name}</h3>
                        <ul>
                            {group.items.map((item) => {
                                const [Icon, color] = TECH[item.name] ?? FALLBACK;

                                return (
                                    <li key={item.name} data-tech={item.name} style={{ "--tech-color": color } as CSSProperties}>
                                        <Icon aria-hidden="true" />
                                        <span>{item.name}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}