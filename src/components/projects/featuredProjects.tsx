import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useJson } from "../../hooks/useJson.ts";
import { ProjectCard, type Project } from "./projectCard.tsx";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

function Carousel({ projects }: { projects: Project[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const [edges, setEdges] = useState({ left: false, right: false });

    function update() {
        const el = ref.current;
        if (!el) return;
        setEdges({
            left: el.scrollLeft > 2,
            right: el.scrollLeft + el.clientWidth < el.scrollWidth - 2,
        });
    }

    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [projects.length]);

    function move(direction: number) {
        const el = ref.current;
        el?.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
    }

    const classes = [
        "carousel__track",
        edges.left ? "carousel__track--fade-left" : "",
        edges.right ? "carousel__track--fade-right" : "",
    ].join(" ");

    return (
        <div>
            <div ref={ref} className={classes} onScroll={update}>
                {projects.map((p) => <ProjectCard key={p.id} project={p}/>)}
            </div>

            {(edges.left || edges.right) && (
                <div className="carousel__controls">
                    <button onClick={() => move(-1)} disabled={!edges.left} aria-label="Previous project"><FaArrowLeft/></button>
                    <button onClick={() => move(1)} disabled={!edges.right} aria-label="Next project"><FaArrowRight/></button>
                </div>
            )}
        </div>
    );
}

export function FeaturedProjects() {
    const content = useJson<{ featured_projects: string[] }>("content.json");
    const all = useJson<{ projects: Project[] }>("projects.json");

    if (content.loading || all.loading) return null;
    if (content.error || all.error) return <p className="projects">Couldn't load projects.</p>;

    const featured = (content.data?.featured_projects ?? []).flatMap(
        (id) => all.data?.projects.find((p) => p.id === id) ?? []
    );

    return (
        <section className="projects">
            <div className="projects__heading">
                <h2>Featured projects</h2>
                <Link className="projects__nav" to="/projects">
                    All projects
                    <FaArrowRight size={12}/>
                </Link>
            </div>
            <Carousel projects={featured}/>
        </section>
    );
}