import { FaPlus } from "react-icons/fa6";
import { useJson } from "../../hooks/useJson";
import "./faq.css";

type FaqData = { faq: { items: { question: string; answer: string }[] } };

export function Faq() {
    const { data } = useJson<FaqData>("content.json");

    if (!data) return null;

    return (
        <section className="faq">
            <h2>FAQ</h2>

            <div className="faq__list">
                {data.faq.items.map((item) => (
                    <details className="faq__item" name="faq" key={item.question}>
                        <summary>
                            <span className="faq__question">{item.question}</span>
                            <FaPlus size={14} aria-hidden="true" />
                        </summary>
                        <p>{item.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}