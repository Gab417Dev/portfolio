import { HashRouter, Routes, Route } from "react-router";
import { Hero } from "./components/hero/hero.tsx";
import { FeaturedProjects } from "./components/projects/featuredProjects.tsx";
import { ProjectsPage } from "./components/projects/projectsPage.tsx";
import { ProjectDetails } from "./components/projects/projectDetails.tsx";
import "./App.css";
import {Stack} from "./components/stack/stack.tsx";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route
                    path="/"
                    element=
                    {
                        <>
                            <Hero/>
                            <FeaturedProjects/>
                            <Stack/>
                        </>
                    }
                />
                <Route
                    path="/projects"
                    element=
                    {
                        <ProjectsPage/>
                    }
                />
                <Route path="/projects/:id" element={<ProjectDetails />} />
            </Routes>
        </HashRouter>
    );
}

export default App;