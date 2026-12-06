import { Link } from "react-router";
import { FaArrowLeft } from "react-icons/fa6";
import "./notFound.css";

export function NotFound() {
    return (
        <section className="not-found">
            <p className="not-found__code">404</p>
            <h1>This page doesn't exist</h1>
            <p className="not-found__text">
                Either the link is wrong, or I have made a mistake (yes, i could be that dumb).
            </p>
            <Link className="projects__back" to="/">
                <FaArrowLeft size={13} />
                Back home
            </Link>
        </section>
    );
}