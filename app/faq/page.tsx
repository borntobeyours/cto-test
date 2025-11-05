'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'Standard shipping typically takes 3-5 business days. Express shipping is available and takes 1-2 business days. Orders placed before 2 PM are shipped the same day.',
        },
        {
          q: 'Do you offer free shipping?',
          a: 'Yes! We offer free standard shipping on all orders over $50. For orders under $50, standard shipping costs $10.',
        },
        {
          q: 'Can I track my order?',
          a: 'Absolutely! Once your order ships, you will receive a tracking number via email. You can use this to track your package in real-time.',
        },
        {
          q: 'Do you ship internationally?',
          a: 'Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination.',
        },
      ],
    },
    {
      category: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. Some items may have different return policies.',
        },
        {
          q: 'How do I initiate a return?',
          a: 'Contact our customer service team with your order number, and they will guide you through the return process and provide you with a return shipping label.',
        },
        {
          q: 'When will I receive my refund?',
          a: 'Refunds are typically processed within 5-7 business days after we receive your returned item. The funds will be returned to your original payment method.',
        },
        {
          q: 'Are return shipping costs covered?',
          a: 'Return shipping is free for defective or incorrect items. For other returns, a small return shipping fee may apply.',
        },
      ],
    },
    {
      category: 'Payment & Security',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay.',
        },
        {
          q: 'Is my payment information secure?',
          a: 'Yes! We use industry-standard SSL encryption to protect your payment information. We never store your full credit card details on our servers.',
        },
        {
          q: 'Can I save my payment information for future purchases?',
          a: 'Yes, you can securely save your payment methods to your account for faster checkout on future orders.',
        },
      ],
    },
    {
      category: 'Account & Orders',
      questions: [
        {
          q: 'Do I need an account to place an order?',
          a: 'No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, and access exclusive deals.',
        },
        {
          q: 'How do I reset my password?',
          a: 'Click on "Forgot Password" on the login page and follow the instructions. You will receive an email with a link to reset your password.',
        },
        {
          q: 'Can I modify or cancel my order?',
          a: 'You can modify or cancel your order within 1 hour of placing it. After that, please contact customer service for assistance.',
        },
      ],
    },
  ];

  return (
    <main className="bg-gray-50">
      <div className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl">Find answers to common questions</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {faqs.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-8">
              <h2 className="text-2xl font-bold mb-4">{section.category}</h2>
              <div className="space-y-4">
                {section.questions.map((faq, faqIndex) => {
                  const globalIndex = sectionIndex * 100 + faqIndex;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div key={faqIndex} className="bg-white rounded-lg shadow-sm overflow-hidden">
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold pr-8">{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4 text-gray-700">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-gradient-to-r from-[#10b981] to-[#059669] text-white rounded-lg p-8 text-center mt-12">
            <h2 className="text-2xl font-bold mb-2">Still have questions?</h2>
            <p className="mb-6">Our customer support team is here to help</p>
            <a
              href="/contact"
              className="inline-block bg-white text-[#10b981] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
