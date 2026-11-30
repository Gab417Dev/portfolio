import { Link } from "react-router";
import { ProjectStatus, ProjectTags, ProjectLinks } from "./projectParts";
import "./projects.css";

export type Project = {
    id: string;
    name: string;
    description: string;
    full_description_file?: string;
    status: string;
    tags: string[];
    links: { github: string; website: string };
};

export function ProjectCard({ project }: { project: Project }) {
    const { id, name, description, status, tags, links } = project;

    return (
        <article className="project-card">
            <div className="project-card__header">
                <h3>
                    <Link className="project-card__title" to={`/projects/${id}`}>{name}</Link>
                </h3>
                <ProjectStatus status={status} />
            </div>

            <p>{description}</p>

            <ProjectTags tags={tags}/>
            <ProjectLinks links={links}/>
        </article>
    );
}