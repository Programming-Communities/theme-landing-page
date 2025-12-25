// sections/Faqs.tsx
'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "How do I join the programming communities?",
    answer: "Simply sign up with your email address. You'll get immediate access to our free communities and can upgrade to premium features anytime."
  },
  {
    question: "Are the courses free?",
    answer: "We offer both free and paid courses. Many introductory courses are free, while advanced courses and certifications require a subscription."
  },
  {
    question: "Do you offer job placement assistance?",
    answer: "Yes! Our premium members get access to job boards, resume reviews, and interview preparation sessions with industry experts."
  },
  {
    question: "Can I learn at my own pace?",
    answer: "Absolutely. All our courses are self-paced with lifetime access once you enroll. You can learn whenever it's convenient for you."
  },
  {
    question: "Is there a mobile app available?",
    answer: "Yes, we have mobile apps for both iOS and Android. You can download them from the respective app stores."
  },
  {
    question: "What programming languages do you teach?",
    answer: "We cover a wide range including JavaScript, TypeScript, Python, React, Next.js, Node.js, and many more modern technologies."
  }
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-text-secondary">
            Find answers to common questions about our platform
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-surface/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary" />
                ) : (
                  <ChevronDown className="text-text-secondary" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-text-secondary">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}