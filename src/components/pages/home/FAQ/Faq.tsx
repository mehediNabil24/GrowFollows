"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react"

const FaqItem = ({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) => {
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center py-6 text-left group transition-all"
      >
        <span
          className={`text-lg md:text-xl font-medium transition-colors ${isOpen ? "text-[#ae38e7]" : "text-white/90 group-hover:text-white"}`}
        >
          {question}
        </span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
            isOpen
              ? "bg-[#ae38e7] border-[#ae38e7] text-white"
              : "border-white/20 text-white/40 group-hover:border-white/40 group-hover:text-white"
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}
      >
        <p className="text-white/60 leading-relaxed text-base md:text-lg">{answer}</p>
      </div>
    </div>
  )
}

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState("smm")
  const [openItem, setOpenItem] = useState<string | null>(null)

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? null : id)
  }

  const smmFaqs = [
    {
      id: "1",
      question: "What is an SMM panel?",
      answer:
        "An SMM (Social Media Marketing) panel is a platform that provides social media growth services like likes, followers, and views.",
    },
    {
      id: "2",
      question: "How does an SMM panel work?",
      answer: "SMM panels use automated systems to deliver social media services quickly after purchase.",
    },
    {
      id: "3",
      question: "Are SMM panels safe to use?",
      answer: "Reputable panels like Growfollows do not require passwords and follow secure methods.",
    },
  ]

  const growfollowsFaqs = [
    {
      id: "4",
      question: "What is Growfollows?",
      answer: "Growfollows is a trusted SMM panel offering high-quality services since 2021.",
    },
    {
      id: "5",
      question: "Is registration free?",
      answer: "Yes, registration is completely free for all users.",
    },
  ]

  const currentFaqs = activeTab === "smm" ? smmFaqs : growfollowsFaqs

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-t from-[#ae38e7]/10 to-transparent blur-3xl opacity-30" />

      <div className="container relative z-10 mx-auto px-4 max-w-4xl">
        <div className="flex flex-col items-center mb-12">
          <div className="flex gap-4 mb-6">
            <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-[#ae38e7] hover:border-[#ae38e7] transition-all group">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-[#ae38e7] hover:border-[#ae38e7] transition-all group">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-center text-white mb-12 tracking-tight">
            Frequently Asked Question
          </h2>

          <div className="p-1.5 rounded-full border border-white/10 bg-[#12081d] flex items-center">
            <button
              onClick={() => setActiveTab("smm")}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "smm"
                  ? "bg-gradient-to-r from-[#ae38e7] to-[#7024ea] text-white shadow-[0_0_20px_rgba(174,56,231,0.3)]"
                  : "text-white/50 hover:text-white"
              }`}
            >
              FAQs about SMM Panel
            </button>
            <button
              onClick={() => setActiveTab("growfollows")}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "growfollows"
                  ? "bg-gradient-to-r from-[#ae38e7] to-[#7024ea] text-white shadow-[0_0_20px_rgba(174,56,231,0.3)]"
                  : "text-white/50 hover:text-white"
              }`}
            >
              FAQs about Growfollows
            </button>
          </div>
        </div>

        <div className="mt-16 space-y-2">
          {currentFaqs.map((faq) => (
            <FaqItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openItem === faq.id}
              onClick={() => toggleItem(faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
