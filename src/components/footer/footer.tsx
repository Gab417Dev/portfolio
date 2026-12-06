import { Link } from "react-router";
import {
    SiGithub,
    SiInstagram,
    SiReddit,
    SiTiktok,
    SiTwitch,
    SiYoutube,
} from "react-icons/si";
import "./footer.css";

const SOCIAL_LINKS = [
    { name: "Instagram", href: "https://www.instagram.com/gab417.official", Icon: SiInstagram },
    { name: "TikTok", href: "https://www.tiktok.com/@gab417.official", Icon: SiTiktok },
    { name: "Twitch", href: "https://www.twitch.tv/gab417dd_", Icon: SiTwitch },
    { name: "YouTube", href: "https://www.youtube.com/@Gab417random", Icon: SiYoutube },
    { name: "Reddit", href: "https://www.reddit.com/user/Gab417Dev/", Icon: SiReddit },
    { name: "GitHub", href: "https://github.com/Gab417Dev", Icon: SiGithub },
];

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__main">
                    <nav className="footer__group" aria-label="Useful links">
                        <h2>Useful links</h2>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/projects">Projects</Link></li>
                            <li><Link to="/offduty">Off duty</Link></li>
                            <li>
                                <a href="https://digital-dreamers.it" target="_blank" rel="noreferrer">
                                    Digital Dreamers
                                </a>
                            </li>
                            <li><a href="mailto:gab@digital-dreamers.it">Contact</a></li>
                        </ul>
                    </nav>

                    <nav className="footer__group" aria-label="Social media">
                        <h2>Follow me</h2>
                        <ul className="footer__socials">
                            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                                <li key={name}>
                                    <a href={href} target="_blank" rel="noreferrer">
                                        <Icon aria-hidden="true" />
                                        <span>{name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="footer__credits" aria-label="Credits">
                    <p>
                        Video game images via{" "}
                        <a href="https://www.igdb.com" target="_blank" rel="noreferrer">IGDB</a>.
                    </p>
                    <p>
                        Movie and TV images via{" "}
                        <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">TMDB</a>.
                    </p>
                </div>

                <div className="footer__bottom">
                    <span>© {new Date().getFullYear()} Gabriel K.</span>
                    <a href="mailto:gab@digital-dreamers.it">gab@digital-dreamers.it</a>
                </div>
            </div>
        </footer>
    );
}
