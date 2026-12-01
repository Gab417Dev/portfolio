import { Link, useSearchParams } from "react-router";
import { FaArrowLeft } from "react-icons/fa6";
import { useJson } from "../../hooks/useJson.ts";
import { ProjectCard, type Project } from "./projectCard.tsx";

export function ProjectsPage() {
    const { data, loading, error } = useJson<{ projects: Project[] }>("projects.json");
    const [params, setParams] = useSearchParams();

    const selected = params.getAll("tag");
    const projects = data?.projects ?? [];
    const allTags = [...new Set(projects.flatMap((p) => p.tags))];

    const visible = selected.length === 0
        ? projects
        : projects.filter((p) => selected.every((tag) => p.tags.includes(tag)));

    function toggle(tag: string) {
        const next = selected.includes(tag)
            ? selected.filter((t) => t !== tag)
            : [...selected, tag];

        setParams({ tag: next }, { replace: true });
    }

    return (
        <section className="projects">
            <Link className="projects__back" to="/">
                <FaArrowLeft size={13}/>
                Home
            </Link>

            <h1>Projects</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Couldn't load projects.</p>}

            <div className="projects__filters" role="group" aria-label="Filter by tag">
                {allTags.length > 0 && (
                    <button aria-pressed={selected.length === 0} onClick={() => setParams({}, { replace: true })}>
                        All
                    </button>
                )}
                {allTags.map((tag) => (
                    <button key={tag} aria-pressed={selected.includes(tag)} onClick={() => toggle(tag)}>
                        {tag}
                    </button>
                ))}
            </div>

            <div className="projects__grid">
                {visible.map((p) => <ProjectCard key={p.id} project={p}/>)}
            </div>
        </section>
    );
}