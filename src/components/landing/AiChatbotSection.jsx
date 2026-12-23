import Link from "next/link";
import Icon from "./icon";
import { Checks } from "./ui";
import { ChatbotMock } from "./visuals";

export default function AiChatbotSection() {
  return (
    <section className="section" id="ai-chatbot">
      <div className="wrap split">
        <div className="reveal">
          <div className="eyebrow">AI chatbot</div>
          <h2>
            Never miss an enquiry <em>again.</em>
          </h2>
          <p>
            Students and parents message at all hours. Your AI chatbot answers
            common questions instantly, captures their details as leads, and
            hands the conversation to your team when a person is needed.
          </p>
          <Checks
            items={[
              "Instant answers to common questions",
              "Captures every contact as a new lead",
              "Hands over to your team at the right moment",
            ]}
          />
          <Link className="text-link" href="/products/ai-chatbot">
            Meet the AI chatbot <Icon name="arrow" />
          </Link>
        </div>
        <div className="reveal zoom" style={{ "--d": ".15s" }}>
          <ChatbotMock />
        </div>
      </div>
    </section>
  );
}

