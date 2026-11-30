import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FaArrowLeft } from "react-icons/fa6";
import { useJson } from "../../hooks/useJson.ts";
import type { Project } from "./projectCard.tsx";
import { ProjectStatus, ProjectTags, ProjectLinks } from "./projectParts";
import "./projects.css";

function useText(path?: string) {
    const [result, setResult] = useState<{ path: string; text: string | null }>();

    useEffect(() => {
        if (!path) return;
        const controller = new AbortController();

        fetch(`${import.meta.env.BASE_URL}${path}`, { signal: controller.signal })
            .then((res) => {
                if (!res.ok || res.headers.get("content-type")?.includes("text/html")) {
                    throw new Error("File not found");
                }
                return res.text();
            })
            .then((text) => setResult({ path, text }))
            .catch(() => {
                if (!controller.signal.aborted) setResult({ path, text: null });
            });

        return () => controller.abort();
    }, [path]);

    const current = result?.path === path ? result : undefined;

    return {
        text: current?.text,
        loading: Boolean(path) && !current,
        error: current?.text === null,
    };
}

export function ProjectDetails() {
    const { id } = useParams();
    const { data, loading, error } = useJson<{ projects: Project[] }>("projects.json");
    const project = data?.projects.find((p) => p.id === id);
    const markdown = useText(project?.full_description_file);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return null;

    return (
        <section className="projects">
            <Link className="projects__back" to="/projects">
                <FaArrowLeft size={13}/>
                Projects
            </Link>

            {error && <p>Couldn't load projects.</p>}
            {!error && !project && <p>Project not found.</p>}

            {project && (
                <article className="project-details">
                    <div className="project-card__header">
                        <h1>{project.name}</h1>
                        <ProjectStatus status={project.status}/>
                    </div>
                    <ProjectTags tags={project.tags}/>
                    <ProjectLinks links={project.links}/>

                    <div className="markdown">
                        {markdown.loading && <p>Loading...</p>}
                        {markdown.text ? (
                            <Markdown remarkPlugins={[remarkGfm]}>{markdown.text}</Markdown>
                        ) : (
                            !markdown.loading && <p>{project.description}</p>
                        )}
                    </div>
                </article>
            )}
        </section>
    );
}