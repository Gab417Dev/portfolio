import { useJson } from "../../hooks/useJson.ts";
import { SiGithub } from "react-icons/si";
import { LuMail } from "react-icons/lu";
import "./hero.css";

interface ThirdPartyData {
    github: {
        stars: number;
        followers: number;
        total_repos: number;
        public_repos: number;
        private_repos: number;
    };
    wakatime: {
        total_time: string;
        daily_average: string;
        top_languages: {
            name: string;
            percent: number;
        }[];
    };
}

const IGNORED_LANGUAGES = new Set([
    "json", "markdown", "yaml", "toml", "text", "other",
]);

function ProfilePicture({ size = 88 }) {
    return (
        <img
            src="https://github.com/Gab417Dev.png"
            alt="pfp"
            width={size}
            height={size}
            className="hero__pfp"
        />
    );
}

export function Hero() {
    const { data, loading, error } =
        useJson<ThirdPartyData>("thirdParty.json");

    const stars = data?.github.stars ?? 0;
    const repositories = data?.github.total_repos ?? 0;
    const codingTime = data?.wakatime.total_time ?? "-";
    const dailyAverage = data?.wakatime.daily_average ?? "-";

    const topLanguage =
        data?.wakatime.top_languages.find(
            (language) => !IGNORED_LANGUAGES.has(language.name.toLowerCase())
        )?.name ?? "-";

    return (
        <section className="hero">
            <div className="hero__identity">
                <ProfilePicture />

                <div className="hero__introduction">
                    <div className="hero__name">
                        <h1>Gab</h1>

                        {!loading && !error && stars >= 1 && (
                            <span className="hero__stars">
                                ★ {stars}
                            </span>
                        )}
                    </div>

                    <p className="hero__role">
                        Low-level &amp; Graphics Programmer
                    </p>

                    <p className="hero__affiliation">
                        Founder of <a href="https://digital-dreamers.it" target="_blank"><strong>Digital Dreamers</strong></a>
                    </p>

                    <div className="hero__actions">
                        <a
                            href="https://github.com/Gab417Dev"
                            target="_blank"
                            className="hero__button hero__button--primary"
                        >
                            <SiGithub size={18} />
                            GitHub
                        </a>

                        <a
                            href="mailto:gab@digital-dreamers.it"
                            className="hero__button hero__button--secondary"
                        >
                            <LuMail size={18} />
                            Email
                        </a>
                    </div>
                </div>
            </div>

            <div className="hero__divider" />

            <div className="hero__statistics">
                <div className="hero__stat">
                    <span className="hero__stat-label">
                        Repositories
                    </span>
                    <span className="hero__stat-value">
                        {loading ? "-" : error ? "-" : repositories}
                    </span>
                </div>

                <div className="hero__stat">
                    <span className="hero__stat-label">
                        Last 7 days
                    </span>
                    <span className="hero__stat-value">
                        {loading ? "-" : error ? "-" : codingTime}
                    </span>
                </div>

                <div className="hero__stat">
                    <span className="hero__stat-label">
                        Daily average
                    </span>
                    <span className="hero__stat-value">
                        {loading ? "-" : error ? "-" : dailyAverage}
                    </span>
                </div>

                <div className="hero__stat">
                    <span className="hero__stat-label">
                        Top language
                    </span>
                    <span className="hero__stat-value">
                        {loading ? "-" : error ? "-" : topLanguage}
                    </span>
                </div>
            </div>
        </section>
    );
}