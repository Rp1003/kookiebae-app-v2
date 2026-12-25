'use client';

import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { RevealGroup, RevealItem } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { FAQS } from '@/libs/constant';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-cream pt-20 pb-32 md:pt-28 md:pb-40">
      <Container size="narrow">
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title="FAQs"
          description="Everything you need to know before you order."
        />
        <RevealGroup stagger={0.05} className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <RevealItem
                key={faq.question}
                className={`rounded-[24px] transition-colors duration-300 ${open ? 'bg-pink' : 'bg-mint'}`}
              >
                <h3 className="text-xl">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[24px] px-6 py-5 text-left"
                  >
                    {faq.question}
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full bg-choc text-cream transition-transform duration-300 ${
                        open ? 'rotate-45' : ''
                      }`}
                    >
                      <Plus className="size-5" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                {/* grid-rows 0fr → 1fr animates height without measuring the DOM */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!open}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6">{faq.answer}</p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
