
"use client";

import React, { useState, useRef, useEffect } from "react";
import Fuse from "fuse.js";
import { motion, AnimatePresence } from "framer-motion";
import {
  IoMdSend,
  IoMdClose,
} from "react-icons/io";
import {
  BsChatDots,
  BsRobot,
} from "react-icons/bs";
import {
  Sparkles,
  Minus,
} from "lucide-react";

type Message = {
  id: string;
  from: "user" | "bot";
  text: string;
  typing?: boolean;
};

const SAMPLE_FAQS = [
  {
    question: "Your name?",
    answer: "Hi! I'm Boti 🤖, Bhakti's portfolio assistant!",
  },
  {
    question: "Tech stack?",
    answer:
      "Bhakti works with Next.js, React, TailwindCSS, WordPress, WooCommerce, Python, SQL, and GCP. 🚀",
  },
  {
    question: "Contact info?",
    answer:
      "You can reach Bhakti at jadhavbhakti1512@gmail.com or through the Contact section! 📧",
  },
  {
    question: "Freelance work?",
    answer:
      "Bhakti is open to exploring exciting opportunities and collaborations! 💼",
  },
  {
    question: "Projects done?",
    answer:
      "Bhakti has worked on e-commerce and full-stack projects. Check out the Projects section to explore her work! 😎",
  },
];

const SMALL_TALK = [
  {
    question: ["What is your name?", "Who are you"],
    answer: "Hi! I'm Boti 🤖, Bhakti's portfolio assistant!",
  },
  {
    question: ["hi", "hello", "hey"],
    answer: "Hey there! 👋 Welcome to Bhakti's portfolio!",
  },
  {
    question: ["how are you", "how are you doing"],
    answer: "I'm doing great! 🤖 Thanks for asking!",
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
    answer: "Why do programmers prefer dark mode? Because light attracts bugs! 😆",
  },
  {
    question: ["help", "can you help me"],
    answer: "Of course! Ask me about Bhakti's skills, projects, certifications, or contact details! 🚀",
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
];

const QUICK_QUESTIONS = [
  "Your name?",
  "Tech stack?",
  "Projects done?",
  "Contact info?",
];

export default function FAQChatbot() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [open, setOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const allFAQs = [...SAMPLE_FAQS, ...SMALL_TALK];

  const [fuse] = useState(
    () =>
      new Fuse(allFAQs, {
        keys: ["question"],
        includeScore: true,
        threshold: 0.4,
      })
  );

  // Scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  // Welcome message and autofocus
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();

      if (messages.length === 0) {
        setMessages([
          {
            id: "welcome",
            from: "bot",
            text: "Hey there! 👋 I'm Boti, Bhakti's portfolio assistant. Ask me anything about her!",
          },
        ]);
      }
    }
  }, [open]);

  // Cleanup typing timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function addUserMessage(text: string) {
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        from: "user",
        text,
      },
    ]);
  }

  function handleSend(
    e?: React.FormEvent,
    quickQuestion?: string
  ) {
    e?.preventDefault();

    const trimmed = (quickQuestion ?? query).trim();

    if (!trimmed || isTyping) return;

    addUserMessage(trimmed);
    setQuery("");
    setIsTyping(true);

    const results = fuse.search(trimmed);

    let answer =
      "🤔 I couldn't find an exact answer. Try asking about Bhakti's skills, projects, certifications, or contact details!";

    if (
      results.length > 0 &&
      results[0].score !== undefined &&
      results[0].score <= 0.4
    ) {
      answer = results[0].item.answer;
    }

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
    }, 1000);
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
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(true)}
            aria-label="Open chatbot"
            className="fixed bottom-6 right-6 z-[999] w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 text-white shadow-2xl shadow-teal-500/40 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <BsChatDots size={28} />
            </motion.div>

            {/* Online Dot */}
            <span className="absolute top-0 right-0 w-4 h-4 bg-green-400 border-[3px] border-white dark:border-gray-900 rounded-full" />

            {/* Glow */}
            <span className="absolute inset-0 rounded-full bg-teal-400/30 animate-ping -z-10" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.85 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-5 right-4 sm:right-6 z-[999] w-[calc(100vw-32px)] sm:w-[390px] h-[min(620px,80vh)] rounded-3xl overflow-hidden border border-teal-500/30 shadow-2xl shadow-teal-900/30 bg-white dark:bg-[#101b2d] flex flex-col"
          >
            {/* Header */}
            <div className="relative overflow-hidden px-5 py-5 bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 text-white">

              <div className="absolute -right-10 -top-16 w-40 h-40 rounded-full border border-white/20" />
              <div className="absolute -right-5 -top-10 w-28 h-28 rounded-full border border-white/20" />

              <div className="relative flex justify-between items-center">

                <div className="flex items-center gap-3">

                  {/* Bot Avatar */}
                  <div className="relative w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <BsRobot size={27} />

                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-teal-600 rounded-full" />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">
                      Boti Assistant 🤖
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-teal-50">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
                      Online • Ready to help
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Minimize chatbot"
                    className="p-2 rounded-xl hover:bg-white/20 transition"
                  >
                    <Minus size={21} />
                  </button>

                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close chatbot"
                    className="p-2 rounded-xl hover:bg-white/20 transition"
                  >
                    <IoMdClose size={22} />
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-gray-50 dark:bg-[#0b1423]">

              {/* Date Label */}
              <div className="text-center">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 bg-gray-200/70 dark:bg-white/5 px-3 py-1 rounded-full">
                  Welcome to Boti
                </span>
              </div>

              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${
                    m.from === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {m.from === "bot" && (
                    <div className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-white flex items-center justify-center mr-2 mt-1">
                      <BsRobot size={17} />
                    </div>
                  )}

                  <div
                    className={`max-w-[78%] px-4 py-3 text-sm leading-6 shadow-sm ${
                      m.from === "user"
                        ? "bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-2xl rounded-br-sm"
                        : "bg-white dark:bg-[#1b2a40] text-gray-800 dark:text-gray-100 rounded-2xl rounded-bl-sm border border-gray-100 dark:border-gray-700"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing Animation */}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 text-white flex items-center justify-center">
                    <BsRobot size={17} />
                  </div>

                  <div className="flex gap-1.5 px-4 py-4 rounded-2xl bg-white dark:bg-[#1b2a40] border border-gray-100 dark:border-gray-700">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                        className="w-2 h-2 rounded-full bg-teal-500"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-4 py-3 bg-white dark:bg-[#101b2d] border-t border-gray-100 dark:border-gray-700">

              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-teal-500" />
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  QUICK QUESTIONS
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    disabled={isTyping}
                    onClick={() => handleSend(undefined, q)}
                    className="shrink-0 text-xs font-medium px-3 py-2 rounded-full border border-teal-500/30 text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10 hover:bg-teal-500 hover:text-white transition disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="p-4 bg-white dark:bg-[#101b2d] border-t border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center gap-2 p-1.5 rounded-2xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-[#0b1423] focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">

                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask me anything..."
                  disabled={isTyping}
                  className="flex-1 min-w-0 px-3 py-2 bg-transparent outline-none text-sm text-gray-800 dark:text-white placeholder-gray-400"
                />

                <button
                  type="submit"
                  disabled={!query.trim() || isTyping}
                  aria-label="Send message"
                  className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center hover:shadow-lg hover:shadow-teal-500/30 transition disabled:opacity-40"
                >
                  <IoMdSend size={19} />
                </button>
              </div>

              <p className="text-center text-[10px] text-gray-400 mt-3">
                Powered by Boti • Bhakti's Portfolio Assistant
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
