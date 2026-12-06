import { Link } from "react-router";
import { FaArrowLeft, FaPlus } from "react-icons/fa6";
import { useJson } from "../../hooks/useJson";
import "../faq/faq.css";
import "./offDuty.css";

type Cover = { name: string; cover_link: string };
type MediaGroup = { top: Cover[]; latest: Cover };
type Facts = Record<string, string>;

type Data = {
    qnanc: { items: { question: string; answer: string }[] };
    off_duty: {
        media: { games: MediaGroup; movies: MediaGroup; series: MediaGroup };
        life: {
            relationship_status: string;
            origins: string;
            home: string;
            birthday: string;
            languages: { name: string; level: string }[];
            setup: Facts;
            fuel: Facts;
        };
    };
};

const LABELS: Record<string, string> = { OS: "OS", WM: "WM", energy_drink: "Energy drink" };

function label(key: string) {
    if (LABELS[key]) return LABELS[key];
    const text = key.replaceAll("_", " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function CoverCard({ cover, rank, latest }: { cover: Cover; rank?: number; latest?: boolean }) {
    return (
        <figure className={`cover${latest ? " cover--latest" : ""}`}>
            <div className="cover__image">
                <img src={cover.cover_link} alt={cover.name} loading="lazy" />
                {rank && <span className="cover__rank">{rank}</span>}
            </div>
            <figcaption>{cover.name}</figcaption>
        </figure>
    );
}

function MediaRow({ title, group, latestTag }: { title: string; group: MediaGroup; latestTag: string }) {
    return (
        <div className="media__row">
            <h3>{title}</h3>

            <div className="media__body">
                <div className="media__top">
                    <span className="media__label">Top 3</span>
                    <div className="media__top-covers">
                        {group.top.map((c, i) => <CoverCard key={c.name} cover={c} rank={i + 1} />)}
                    </div>
                </div>

                <div className="media__latest">
                    <span className="media__label media__label--accent">{latestTag}</span>
                    <CoverCard cover={group.latest} latest />
                </div>
            </div>
        </div>
    );
}

function FactList({ title, facts }: { title: string; facts: Facts }) {
    return (
        <div className="life__card">
            <h3>{title}</h3>
            <dl>
                {Object.entries(facts).map(([key, value]) => (
                    <div key={key}>
                        <dt>{label(key)}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export function OffDuty() {
    const { data, loading, error } = useJson<Data>("lessSeriousContent.json");

    return (
        <>
            <section className="offduty">
                <Link className="projects__back" to="/">
                    <FaArrowLeft size={13} />
                    Home
                </Link>

                <div className="offduty__intro">
                    <div>
                        <h1>Off duty</h1>
                        <p>
                            Welcome to the forgotten part of the portfolio, where I stop pretending
                            like im some professional 10x developer who's cool or something.
                        </p>
                    </div>
                </div>

                {loading && <p>Loading...</p>}
                {error && <p>Couldn't load this page.</p>}

                {data && (
                    <>
                        <h2>Media</h2>
                        <MediaRow title="Games" group={data.off_duty.media.games} latestTag="Last played" />
                        <MediaRow title="Movies" group={data.off_duty.media.movies} latestTag="Last watched" />
                        <MediaRow title="Series" group={data.off_duty.media.series} latestTag="Last watched" />

                        <h2>Life</h2>
                        <div className="life">
                            <FactList
                                title="About"
                                facts={{
                                    from: "Albania",
                                    living_in: data.off_duty.life.home,
                                    birthday: "4 July",
                                    status: data.off_duty.life.relationship_status,
                                }}
                            />
                            <FactList
                                title="Languages"
                                facts={Object.fromEntries(data.off_duty.life.languages.map((l) => [l.name, l.level]))}
                            />
                            <FactList title="Setup" facts={data.off_duty.life.setup} />
                            <FactList title="Fuel" facts={data.off_duty.life.fuel} />
                        </div>
                    </>
                )}
            </section>

            {data && (
                <section className="faq">
                    <h2>QNANC</h2>
                    <div className="faq__list">
                        {data.qnanc.items.map((item) => (
                            <details className="faq__item" name="qnanc" key={item.question}>
                                <summary>
                                    <span className="faq__question">{item.question}</span>
                                    <FaPlus size={14} aria-hidden="true" />
                                </summary>
                                <p>{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}