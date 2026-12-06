import { HashRouter, Routes, Route } from "react-router";
import { Hero } from "./components/hero/hero.tsx";
import { FeaturedProjects } from "./components/projects/featuredProjects.tsx";
import { ProjectsPage } from "./components/projects/projectsPage.tsx";
import { ProjectDetails } from "./components/projects/projectDetails.tsx";
import { Stack } from "./components/stack/stack.tsx";
import { Faq } from "./components/faq/faq.tsx";
import { Footer } from "./components/footer/footer.tsx";
import { OffDuty } from "./components/offDuty/offDuty.tsx";
import "./App.css";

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
                            <Faq/>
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
                <Route path="/offduty" element={<OffDuty />} />
            </Routes>
            <Footer/>
        </HashRouter>
    );
}

export default App;