import type { IconType } from "react-icons";
import {
    SiCplusplus, SiLuau, SiTypescript, SiReact,
    SiVite, SiDart, SiFlutter, SiDocker,
} from "react-icons/si";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { RiOpenSourceFill } from "react-icons/ri";
import type { Project } from "./projectCard";

const TAG_ICONS: Record<string, IconType> = {
    "C++": SiCplusplus,
    "TS": SiTypescript,
    "Luau": SiLuau,
    "Dart": SiDart,
    "Docker": SiDocker,
    "Flutter": SiFlutter,
    "React": SiReact,
    "Vite": SiVite,
    "Open Source": RiOpenSourceFill,
};

export function ProjectStatus({ status }: { status: string }) {
    return <span className="project-card__status" data-status={status}>{status}</span>;
}

export function ProjectTags({ tags }: { tags: string[] }) {
    return (
        <div className="project-card__tags">
            {tags.map((tag) => {
                const Icon = TAG_ICONS[tag];

                return (
                    <span key={tag} data-tag={tag}>
                        {Icon && <Icon aria-hidden="true" />}
                        {tag}
                    </span>
                );
            })}
        </div>
    );
}

export function ProjectLinks({ links }: { links: Project["links"] }) {
    return (
        <div className="project-card__links">
            {links.github && (
                <a href={links.github} target="_blank">
                    <FaGithub size={15} aria-hidden="true"/>
                    GitHub
                </a>
            )}
            {links.website && (
                <a href={links.website} target="_blank">
                    <FaArrowUpRightFromSquare size={12} aria-hidden="true"/>
                    Website
                </a>
            )}
        </div>
    );
}