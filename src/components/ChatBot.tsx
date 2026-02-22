import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type Message = { role: "user" | "bot"; text: string };

const knowledgeBase: { keywords: string[]; response: string }[] = [
  {
    keywords: ["admission", "apply", "application", "enroll", "join"],
    response:
      "Admissions for 2025-26 are open! You can apply online through our website. Required documents: 10th & 12th mark sheets, ID proof, passport-size photos, and community certificate. The application fee is ₹500.",
  },
  {
    keywords: ["fee", "fees", "cost", "tuition", "payment"],
    response:
      "The annual tuition fee varies by program:\n• B.Tech: ₹75,000 - ₹1,00,000/year\n• M.Tech: ₹60,000/year\n• MBA: ₹55,000/year\nScholarships are available for meritorious students. Contact the fee counter for exact details.",
  },
  {
    keywords: ["course", "program", "branch", "department", "stream"],
    response:
      "We offer B.Tech in CSE, ECE, EEE, ME, CE, IT, and AI & Data Science. Postgraduate programs include M.Tech and MBA. Each department has state-of-the-art labs and experienced faculty.",
  },
  {
    keywords: ["placement", "job", "recruit", "company", "career"],
    response:
      "Our placement cell ensures excellent career opportunities. Top recruiters include TCS, Infosys, Wipro, UST Global, and more. The average package is 4.5 LPA and highest is 12 LPA. We also provide career counselling and soft-skill training.",
  },
  {
    keywords: ["hostel", "accommodation", "stay", "room"],
    response:
      "We have separate hostels for boys and girls with AC and non-AC rooms. Facilities include Wi-Fi, mess, gym, and 24/7 security. Hostel fee ranges from ₹30,000 - ₹60,000 per year.",
  },
  {
    keywords: ["scholarship", "merit", "financial", "aid"],
    response:
      "Scholarships available: Government scholarships (e-grantz), merit-based institutional scholarships, and SC/ST/OBC fee concessions. Contact the scholarship cell for eligibility and application details.",
  },
  {
    keywords: ["contact", "phone", "email", "address", "location", "reach"],
    response:
      "📍 UKF College of Engineering & Technology, Parippally, Kollam, Kerala - 691574\n📞 +91 474 258 1111\n📧 info@ukfcet.ac.in\nOffice Hours: Mon-Sat, 9 AM - 5 PM",
  },
  {
    keywords: ["facility", "lab", "library", "infrastructure", "campus"],
    response:
      "Our campus features: Modern labs, central library with 50,000+ books, seminar halls, sports grounds, auditorium, Wi-Fi campus, cafeteria, and innovation & entrepreneurship development centre (IEDC).",
  },
  {
    keywords: ["exam", "test", "entrance", "keam", "eligibility"],
    response:
      "Admission is through KEAM / JEE Main scores for B.Tech and GATE / KMAT scores for PG programs. Eligibility: 60% in 10+2 (PCM) for B.Tech. Lateral entry available for diploma holders.",
  },
  {
    keywords: ["hello", "hi", "hey", "good morning", "good evening"],
    response:
      "Hello! 👋 Welcome to UKF College of Engineering & Technology. I'm your virtual assistant. How can I help you today? You can ask about admissions, fees, courses, placements, hostel, and more!",
  },
  {
    keywords: ["thank", "thanks", "bye", "goodbye"],
    response:
      "You're welcome! If you have more questions, feel free to ask anytime. Have a great day! 😊",
  },
];

function findResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.response;
    }
  }
  return "I'm sorry, I couldn't understand your query. You can ask me about admissions, fees, courses, placements, hostel, scholarships, facilities, or contact details. For specific queries, please call +91 474 258 1111.";
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hello! 👋 I'm the UKF College Assistant. Ask me anything about admissions, courses, fees, placements, or campus life!" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Message = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: findResponse(trimmed) }]);
    }, 500);
  };

  return (
    <>
      {/* Chatbot toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full chatbot-gradient flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        aria-label="Open chatbot"
      >
        {open ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-40 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[480px] bg-card rounded-2xl shadow-2xl border border-border flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="chatbot-gradient px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h4 className="text-primary-foreground font-semibold text-sm">UKF College Assistant</h4>
              <p className="text-primary-foreground/70 text-xs">AI-Powered Enquiry Bot</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                    msg.role === "user"
                      ? "chatbot-user-msg text-foreground rounded-br-md"
                      : "chatbot-bot-msg text-foreground rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick suggestions */}
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
            {["Admissions", "Fees", "Courses", "Placements"].map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  const userMsg: Message = { role: "user", text: q };
                  setMessages((prev) => [...prev, userMsg]);
                  setTimeout(() => {
                    setMessages((prev) => [...prev, { role: "bot", text: findResponse(q) }]);
                  }, 500);
                }}
                className="shrink-0 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs font-medium hover:bg-primary/10 hover:text-primary transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your question..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-muted text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={send}
              className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground hover:opacity-90 transition shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
