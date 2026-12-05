
"use client";

import React, { useState, useRef, useEffect } from "react";
import Fuse from "fuse.js";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdSend, IoMdClose } from "react-icons/io";
import { BsChatDots, BsRobot } from "react-icons/bs";
import { Sparkles, Minus } from "lucide-react";

type Message = {
  id: string;
  from: "user" | "bot";
  text: string;
};

type FAQ = {
  question: string[];
  answer: string;
};

const SAMPLE_FAQS: FAQ[] = [
  // ABOUT BHAKTI
  {
    question: [
      "Who is Bhakti?",
      "Tell me about Bhakti",
      "Introduce Bhakti",
      "About Bhakti",
      "Who are you?",
    ],
    answer:
      "Bhakti Jadhav is a Software Engineer from Pune, India, with experience in web development, website maintenance, and software testing. She enjoys technology, creativity, and building meaningful digital experiences. ✨",
  },
  {
    question: [
      "What is Bhakti's full name?",
      "Full name",
      "What is your name?",
      "Who am I talking to?",
    ],
    answer: "Her name is Bhakti Jadhav. I'm Nova, her portfolio assistant! 🤖",
  },
  {
    question: [
      "Where is Bhakti from?",
      "Where does Bhakti live?",
      "Location",
      "Which city?",
    ],
    answer: "Bhakti is based in Pune, Maharashtra, India. 📍",
  },
  {
    question: [
      "What are Bhakti's interests?",
      "What does Bhakti like?",
      "Hobbies",
      "What does she do in free time?",
    ],
    answer:
      "Apart from technology, Bhakti enjoys creative activities like painting, mandala art, and making clay art. 🎨",
  },
  {
    question: [
      "What is Bhakti passionate about?",
      "What motivates Bhakti?",
      "Passion",
    ],
    answer:
      "Bhakti is passionate about technology, continuous learning, creativity, and turning ideas into useful digital experiences. 💡",
  },

  // EDUCATION
  {
    question: [
      "What is Bhakti's qualification?",
      "Education",
      "What did Bhakti study?",
      "Educational background",
    ],
    answer:
      "Bhakti completed her B.Tech in Computer Science Engineering from R. C. Patel Institute of Technology, Shirpur.",
  },
  {
    question: [
      "Which college did Bhakti attend?",
      "College name",
      "Where did she study?",
    ],
    answer:
      "She studied at R. C. Patel Institute of Technology, Shirpur, from 2019 to 2023. 🎓",
  },
  {
    question: [
      "What is Bhakti's CGPA?",
      "Graduation marks",
      "Academic score",
    ],
    answer: "Bhakti graduated with a CGPA of 8.20 out of 10.",
  },
  {
    question: [
      "When did Bhakti graduate?",
      "Graduation year",
      "Passing year",
    ],
    answer: "Bhakti completed her B.Tech in Computer Science Engineering in June 2023.",
  },

  // EXPERIENCE
  {
    question: [
      "Where has Bhakti worked?",
      "Previous company",
      "Company name",
      "Work experience",
    ],
    answer:
      "Bhakti worked as a Software Engineer at Agivant Technology, Baner, Pune, from August 2023 to June 2025.",
  },
  {
    question: [
      "How much experience does Bhakti have?",
      "Years of experience",
      "Professional experience",
      "How many years has she worked?",
    ],
    answer:
      "Bhakti has approximately 2 years of professional experience in web development, website maintenance, customization, and software testing. 💼",
  },
  {
    question: [
      "What was Bhakti's role at Agivant?",
      "Job title",
      "What position did she hold?",
    ],
    answer: "She worked as a Software Engineer at Agivant Technology.",
  },
  {
    question: [
      "When did Bhakti work at Agivant?",
      "Employment duration",
      "When did she leave Agivant?",
    ],
    answer:
      "She worked at Agivant Technology from August 2023 to June 2025.",
  },
  {
    question: [
      "What did Bhakti do at Agivant?",
      "Responsibilities",
      "What was her work?",
      "Daily work",
    ],
    answer:
      "She developed and maintained 20+ WordPress and WooCommerce websites, worked on responsive layouts and website customization, debugged issues, and performed functional, UI, API, and automation testing.",
  },
  {
    question: [
      "How many websites has Bhakti worked on?",
      "Number of websites",
      "How many WordPress websites?",
    ],
    answer:
      "Bhakti developed and maintained more than 20 WordPress and WooCommerce websites during her professional experience.",
  },
  {
    question: [
      "What is Ideal Living?",
      "Ideal Living project",
      "Tell me about her company project",
    ],
    answer:
      "Ideal Living – Health & Wellness E-commerce BI Platform was the project Bhakti worked on during her time at Agivant Technology.",
  },

  // TECHNICAL SKILLS
  {
    question: [
      "What are Bhakti's technical skills?",
      "Skills",
      "What technologies does she know?",
      "Technical expertise",
    ],
    answer:
      "Her technical skills include PHP, Python, JavaScript, React.js, Next.js, WordPress, WooCommerce, HTML, CSS, MySQL, Postman, Playwright, Git, and GitHub. 🚀",
  },
  {
    question: [
      "Does Bhakti know React?",
      "React.js experience",
      "React skills",
    ],
    answer:
      "Yes! React.js is part of Bhakti's technical skill set. She has also used React and Tailwind CSS to build her Systel Computer Centre website.",
  },
  {
    question: [
      "Does Bhakti know Next.js?",
      "Next.js skills",
      "NextJS",
    ],
    answer:
      "Yes, Next.js is one of Bhakti's frontend development skills. She has used it to build her personal portfolio.",
  },
  {
    question: [
      "Does Bhakti know WordPress?",
      "WordPress experience",
      "WordPress skills",
    ],
    answer:
      "Yes! WordPress is one of her key professional skills. She has experience with website customization, custom themes, shortcodes, hooks, filters, and WooCommerce.",
  },
  {
    question: [
      "Does Bhakti know PHP?",
      "PHP skills",
      "PHP programming",
    ],
    answer: "Yes, PHP is one of Bhakti's programming and backend development skills.",
  },
  {
    question: [
      "Does Bhakti know Python?",
      "Python skills",
      "Python programming",
    ],
    answer: "Yes, Python is included in Bhakti's programming skills.",
  },
  {
    question: [
      "Which databases does Bhakti know?",
      "Database skills",
      "SQL knowledge",
    ],
    answer:
      "Bhakti has knowledge of MySQL and SQL as part of her technical skill set.",
  },
  {
    question: [
      "Does Bhakti know automation testing?",
      "Automation testing",
      "Playwright experience",
    ],
    answer:
      "Yes! Bhakti has worked on automation testing using Playwright, along with manual, functional, UI, regression, and API testing.",
  },
  {
    question: [
      "Does Bhakti know Postman?",
      "API testing",
      "Postman skills",
    ],
    answer:
      "Yes! Bhakti has experience performing API testing using Postman.",
  },
  {
    question: [
      "What testing types does Bhakti know?",
      "QA skills",
      "Software testing experience",
    ],
    answer:
      "Her testing experience includes manual testing, functional testing, UI testing, regression testing, API testing, bug reporting, and Playwright automation.",
  },
  {
    question: [
      "Which tools does Bhakti use?",
      "Development tools",
      "Software tools",
    ],
    answer:
      "Bhakti has worked with Git, GitHub, Postman, Playwright, Vercel, GTmetrix, and Power BI.",
  },
  {
    question: [
      "Does Bhakti know Agile?",
      "Agile methodology",
      "SDLC knowledge",
    ],
    answer:
      "Yes! Bhakti is familiar with SDLC and Agile methodologies and has collaborated with team members in an Agile environment.",
  },

  // PROJECTS
  {
    question: [
      "What projects has Bhakti built?",
      "Projects",
      "Show me her projects",
      "Portfolio projects",
    ],
    answer:
      "Bhakti's featured personal projects include the Systel Computer Centre website and her personal Portfolio Website. You can explore both in the Projects section.",
  },
  {
    question: [
      "Tell me about Systel",
      "Systel Computer Centre project",
      "What is the Systel website?",
    ],
    answer:
      "Systel Computer Centre is a responsive website built for a computer training centre. Bhakti developed it using React.js and Tailwind CSS, with deployment on Vercel. 💻",
  },
  {
    question: [
      "What technologies were used in Systel?",
      "Systel tech stack",
      "Systel website technology",
    ],
    answer:
      "The Systel Computer Centre website uses React.js, Tailwind CSS, and Vercel for deployment.",
  },
  {
    question: [
      "Where can I see the Systel website?",
      "Systel live link",
      "Systel demo",
    ],
    answer:
      "You can visit the live Systel Computer Centre website here: https://systel.vercel.app/",
  },
  {
    question: [
      "Tell me about Bhakti's portfolio",
      "Portfolio website",
      "Personal website",
    ],
    answer:
      "Bhakti's personal portfolio is built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. It showcases her experience, skills, projects, certifications, and creative work.",
  },
  {
    question: [
      "Where can I see Bhakti's portfolio?",
      "Portfolio link",
      "Website URL",
    ],
    answer:
      "You can explore Bhakti's portfolio here: https://bhaktij.vercel.app/",
  },
  {
    question: [
      "Can I see her GitHub projects?",
      "GitHub profile",
      "GitHub link",
      "Source code",
    ],
    answer:
      "Absolutely! Visit Bhakti's GitHub profile to explore her repositories: https://github.com/jadhavbhakti1512",
  },

  // CERTIFICATIONS
  {
    question: [
      "What certifications does Bhakti have?",
      "Certifications",
      "Professional certificates",
    ],
    answer:
      "Bhakti's certifications include Google Professional Data Engineer, Microsoft Azure Data Engineer Associate, Google Associate Cloud Engineer, and Google Cloud Digital Leader. 🏅",
  },
  {
    question: [
      "Is Bhakti Google certified?",
      "Google Cloud certifications",
      "Google certificates",
    ],
    answer:
      "Yes! She holds Google Professional Data Engineer, Associate Cloud Engineer, and Cloud Digital Leader certifications.",
  },
  {
    question: [
      "Does Bhakti have an Azure certification?",
      "Microsoft certification",
      "Azure certificate",
    ],
    answer:
      "Yes! Bhakti holds the Microsoft Azure Data Engineer Associate certification.",
  },
  {
    question: [
      "What additional training has Bhakti completed?",
      "Other training",
      "Training programs",
    ],
    answer:
      "Her additional training includes AWS Cloud Practitioner training from Honeywell ICT Academy and Mobile App Development from MKCL.",
  },

  // CREATIVE SIDE
  {
    question: [
      "Is Bhakti creative?",
      "Creative interests",
      "Does she do art?",
    ],
    answer:
      "Yes! Bhakti enjoys expressing her creativity through painting, mandala art, and clay art. Her portfolio also includes a dedicated Creative section. 🎨",
  },
  {
    question: [
      "Does Bhakti paint?",
      "Painting",
      "Painting hobby",
    ],
    answer:
      "Yes! Painting is one of Bhakti's creative interests. You can explore her artwork in the Creative section of her portfolio.",
  },
  {
    question: [
      "What is mandala art?",
      "Does Bhakti make mandalas?",
      "Mandala",
    ],
    answer:
      "Bhakti enjoys creating mandala artwork. You can find examples of her creative work in her portfolio. ✨",
  },
  {
    question: [
      "Does Bhakti make clay art?",
      "Clay art",
      "Clay creations",
    ],
    answer:
      "Yes! Clay art is another of Bhakti's creative interests. She also enjoys making clay Ganpati idols.",
  },
  {
    question: [
      "Where can I see Bhakti's artwork?",
      "Art gallery",
      "Creative portfolio",
    ],
    answer:
      "Visit the Creative section of her portfolio or her Instagram art page: https://www.instagram.com/art.ofwork/",
  },

  // CAREER AND CONTACT
  {
    question: [
      "Is Bhakti looking for opportunities?",
      "Job availability",
      "Is she open to work?",
      "Career opportunities",
    ],
    answer:
      "Bhakti is open to exploring exciting professional opportunities, collaborations, and meaningful connections. 💼",
  },
  {
    question: [
      "Is Bhakti available for freelance work?",
      "Freelance",
      "Freelancing",
      "Can I hire Bhakti?",
    ],
    answer:
      "Bhakti is open to exploring interesting opportunities and collaborations. You can contact her directly to discuss your requirements.",
  },
  {
    question: [
      "How can I contact Bhakti?",
      "Contact details",
      "Get in touch",
      "How to reach her?",
    ],
    answer:
      "You can contact Bhakti through email at jadhavjadhav1512@gmail.com, call her at +91 8805854457, or use the Contact section on her portfolio.",
  },
  {
    question: [
      "What is Bhakti's email?",
      "Email address",
      "Send an email",
    ],
    answer:
      "You can email Bhakti at jadhavbhakti1512@gmail.com 📧",
  },
  {
    question: [
      "What is Bhakti's phone number?",
      "Mobile number",
      "Contact number",
      "Phone number",
    ],
    answer: "Bhakti's contact number is +91 8805854457. 📱",
  },
  {
    question: [
      "What is Bhakti's LinkedIn?",
      "LinkedIn profile",
      "LinkedIn link",
    ],
    answer:
      "Connect with Bhakti on LinkedIn: https://www.linkedin.com/in/bhakti-jadhav-88167920b/",
  },
  {
    question: [
      "Does Bhakti have a resume?",
      "Show resume",
      "Download CV",
      "Resume link",
    ],
    answer:
      "Yes! You can view or download Bhakti's resume from her portfolio using the Resume button.",
  },
  {
    question: [
      "What makes Bhakti different?",
      "Why hire Bhakti?",
      "Strengths",
    ],
    answer:
      "Bhakti brings together professional web development experience, software testing knowledge, cloud certifications, and a creative mindset. She enjoys learning and building user-friendly digital experiences.",
  },
];

const SMALL_TALK: FAQ[] = [
  {
    question: ["hi", "hello", "hey", "hii", "heyy"],
    answer: "Hey there! 👋 Welcome to Bhakti's portfolio. I'm Nova!",
  },
  {
    question: ["how are you", "how are you doing"],
    answer: "I'm doing great! 🤖 Thanks for asking. How can I help you?",
  },
  {
    question: ["thanks", "thank you", "ty"],
    answer: "You're welcome! 😊 Happy to help!",
  },
  {
    question: ["bye", "goodbye", "see you"],
    answer: "Goodbye! Have an amazing day! 👋",
  },
  {
    question: ["joke", "tell me a joke"],
    answer:
      "Why do programmers prefer dark mode? Because light attracts bugs! 😆",
  },
  {
    question: ["help", "can you help me", "what can you do"],
    answer:
      "Of course! Ask me about Bhakti's background, experience, skills, projects, certifications, creative interests, or contact details. 🚀",
  },
  {
    question: ["good morning", "morning"],
    answer: "Good morning! ☀️ Ready to explore Bhakti's portfolio?",
  },
  {
    question: ["good night", "night"],
    answer: "Good night! 🌙 Keep dreaming big!",
  },
  {
    question: ["motivate me", "cheer me up"],
    answer: "Keep learning, keep building, and never give up! 💪✨",
  },
  {
    question: ["who made you", "who created you"],
    answer:
      "I was added to Bhakti's portfolio to help visitors learn more about her work and background. 🤖",
  },
];

const QUICK_QUESTIONS = [
  "About Bhakti",
  "Experience",
  "Tech Skills",
  "Projects",
  "Certifications",
  "Contact",
  "Creative Work",
];

const FALLBACK_ANSWER =
  "I'm not sure about that one yet. 🤔 Try asking me about Bhakti's experience, education, skills, projects, certifications, artwork, or contact details!";

export default function FAQChatbot() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [open, setOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const welcomeShownRef = useRef(false);

  const [fuse] = useState(
    () =>
      new Fuse([...SAMPLE_FAQS, ...SMALL_TALK], {
        keys: ["question"],
        includeScore: true,
        threshold: 0.35,
        ignoreLocation: true,
      })
  );

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  // Welcome message and input focus
  useEffect(() => {
    if (!open) return;

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);

    if (!welcomeShownRef.current) {
      welcomeShownRef.current = true;

      setMessages([
        {
          id: "welcome",
          from: "bot",
          text: "Hey there! 👋 I'm Nova, Bhakti's portfolio assistant. Ask me anything about her!",
        },
      ]);
    }

    return () => clearTimeout(focusTimer);
  }, [open]);

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleSend(
    e?: React.FormEvent,
    quickQuestion?: string
  ) {
    e?.preventDefault();

    const trimmed = (quickQuestion ?? query).trim();

    if (!trimmed || isTyping) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        from: "user",
        text: trimmed,
      },
    ]);

    setQuery("");
    setIsTyping(true);

    const results = fuse.search(trimmed);
    const bestMatch = results[0];

    const answer =
      bestMatch?.score !== undefined && bestMatch.score <= 0.35
        ? bestMatch.item.answer
        : FALLBACK_ANSWER;

    timerRef.current = setTimeout(() => {
      setIsTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          from: "bot",
          text: answer,
        },
      ]);

      timerRef.current = null;
    }, 850);
  }

  function closeChat() {
    setOpen(false);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      setIsTyping(false);
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOpen(true)}
            aria-label="Open Nova assistant"
            className="fixed bottom-5 right-4 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 text-white shadow-xl shadow-teal-500/30 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
          >
            <motion.div
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <BsChatDots size={25} />
            </motion.div>

            <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-green-400 dark:border-[#080f1c]" />
            <span className="absolute inset-0 -z-10 rounded-full bg-teal-400/30 animate-ping" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-0 right-0 z-[999] flex h-[min(680px,92dvh)] w-full flex-col overflow-hidden rounded-t-3xl border border-teal-500/20 bg-white shadow-2xl shadow-teal-950/20 dark:bg-[#101b2d] sm:bottom-5 sm:right-5 sm:h-[min(620px,85dvh)] sm:w-[390px] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 px-4 py-4 text-white sm:px-5 sm:py-5">
              <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute -right-5 -top-10 h-28 w-28 rounded-full border border-white/20" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md sm:h-12 sm:w-12">
                    <BsRobot size={25} />
                    <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-teal-600 bg-green-400" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold sm:text-lg">
                      Nova Assistant 🤖
                    </h3>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-teal-50 sm:text-xs">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
                      Online • Ready to help
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={closeChat}
                    aria-label="Minimize chatbot"
                    className="rounded-xl p-2 transition hover:bg-white/20"
                  >
                    <Minus size={20} />
                  </button>

                  <button
                    onClick={closeChat}
                    aria-label="Close chatbot"
                    className="rounded-xl p-2 transition hover:bg-white/20"
                  >
                    <IoMdClose size={22} />
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-gray-50 px-3 py-4 dark:bg-[#0b1423] sm:px-4 sm:py-5">
              <div className="text-center">
                <span className="rounded-full bg-gray-200/70 px-3 py-1 text-[9px] uppercase tracking-widest text-gray-400 dark:bg-white/5 sm:text-[10px]">
                  Welcome to Nova
                </span>
              </div>

              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${
                    m.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {m.from === "bot" && (
                    <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-white sm:h-8 sm:w-8">
                      <BsRobot size={16} />
                    </div>
                  )}

                  <div
                    className={`max-w-[84%] break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm sm:max-w-[80%] sm:px-4 sm:py-3 sm:text-sm ${
                      m.from === "user"
                        ? "rounded-br-sm bg-gradient-to-r from-teal-500 to-cyan-600 text-white"
                        : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 dark:border-gray-700 dark:bg-[#1b2a40] dark:text-gray-100"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing Animation */}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-white sm:h-8 sm:w-8">
                    <BsRobot size={16} />
                  </div>

                  <div className="flex gap-1.5 rounded-2xl border border-gray-100 bg-white px-4 py-3.5 dark:border-gray-700 dark:bg-[#1b2a40]">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-teal-500"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="shrink-0 border-t border-gray-100 bg-white px-3 py-3 dark:border-gray-700 dark:bg-[#101b2d] sm:px-4">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles size={13} className="text-teal-500" />
                <span className="text-[10px] font-semibold tracking-wide text-gray-500 dark:text-gray-400">
                  EXPLORE BHAKTI
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    disabled={isTyping}
                    onClick={() => handleSend(undefined, q)}
                    className="shrink-0 rounded-full border border-teal-500/30 bg-teal-50 px-3 py-1.5 text-[10px] font-medium text-teal-700 transition hover:bg-teal-500 hover:text-white disabled:opacity-50 dark:bg-teal-500/10 dark:text-teal-400 sm:text-xs"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="shrink-0 border-t border-gray-100 bg-white px-3 pb-3 pt-2 dark:border-gray-700 dark:bg-[#101b2d] sm:px-4 sm:pb-4"
            >
              <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-1.5 transition-all focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 dark:border-gray-600 dark:bg-[#0b1423]">
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask me about Bhakti..."
                  disabled={isTyping}
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-[13px] text-gray-800 outline-none placeholder:text-gray-400 dark:text-white sm:text-sm"
                />

                <button
                  type="submit"
                  disabled={!query.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white transition hover:shadow-lg hover:shadow-teal-500/30 disabled:opacity-40 sm:h-10 sm:w-10"
                >
                  <IoMdSend size={18} />
                </button>
              </div>

              <p className="mt-2 text-center text-[9px] text-gray-400 sm:text-[10px]">
                Powered by Nova • Bhakti's Portfolio Assistant
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
