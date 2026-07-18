import React, { useState } from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'During the time I have worked with Keystone on this project, I have found the team to be highly knowledgeable and results-driven. Their practical understanding of industrial systems helped us complete work with confidence.',
    name: 'Derek Aucoin',
    role: 'Defence Construction Canada',
    initials: 'DA',
  },
  {
    quote:
      'For over 10 years working with Keystone Industries, they have continuously demonstrated excellent technical ability while ensuring superior customer service. Their flexibility has contributed to the success of many project goals.',
    name: 'Michael Carter',
    role: 'Industrial Operations Lead',
    initials: 'MC',
  },
    {
    quote:
      'For over 10 years working with Keystone Industries, they have continuously demonstrated excellent technical ability while ensuring superior customer service. Their flexibility has contributed to the success of many project goals.',
    name: 'Michael Carter',
    role: 'Industrial Operations Lead',
    initials: 'MC',
  },
    {
    quote:
      'For over 10 years working with Keystone Industries, they have continuously demonstrated excellent technical ability while ensuring superior customer service. Their flexibility has contributed to the success of many project goals.',
    name: 'Michael Carter',
    role: 'Industrial Operations Lead',
    initials: 'MC',
  },
    {
    quote:
      'For over 10 years working with Keystone Industries, they have continuously demonstrated excellent technical ability while ensuring superior customer service. Their flexibility has contributed to the success of many project goals.',
    name: 'Michael Carter',
    role: 'Industrial Operations Lead',
    initials: 'MC',
  },
    {
    quote:
      'For over 10 years working with Keystone Industries, they have continuously demonstrated excellent technical ability while ensuring superior customer service. Their flexibility has contributed to the success of many project goals.',
    name: 'Michael Carter',
    role: 'Industrial Operations Lead',
    initials: 'MC',
  },
];

const TestimonialsSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const totalPages = Math.ceil(testimonials.length / 2);

  const handlePageChange = (newPage) => {
    if (newPage === currentPage || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setIsAnimating(false);
    }, 300);
  };

  const displayedTestimonials = testimonials.slice(currentPage * 2, currentPage * 2 + 2);

  return (
    <section className="w-full bg-[#fafafa] px-4 py-14 font-montserrat sm:px-6 md:py-18 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1168px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-wide text-[#070b16] sm:text-4xl lg:text-[42px]">
            Testimonials
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            We have structured our workflow around dependable service, clear
            communication, and practical engineering support for every client.
          </p>
          <div className="mx-auto mt-7 flex max-w-[336px] items-center justify-center">
            <span className="h-px flex-1 bg-gray-300" />
            <span className="h-[3px] w-28 bg-[#e60000]" />
            <span className="h-px flex-1 bg-gray-300" />
          </div>
        </div>

        <div 
          className={`mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 transition-opacity duration-300 ease-in-out ${
            isAnimating ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {displayedTestimonials.map((testimonial, index) => (
            <article key={index} className="relative">
              <div className="relative bg-white px-7 py-9 shadow-[0_18px_42px_rgba(0,0,0,0.08)] sm:px-8 lg:px-10">
                <div className="absolute right-6 top-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#e60000] text-white sm:right-9">
                  <Quote className="h-5 w-5 fill-current" strokeWidth={3} />
                </div>
                <p className="text-sm leading-7 text-gray-700 sm:text-[15px]">
                  &ldquo; {testimonial.quote} &rdquo;
                </p>
                <span className="absolute -bottom-3 left-16 h-6 w-6 rotate-45 bg-white" />
              </div>

              <div className="mt-8 flex items-center gap-4 pl-4 sm:pl-0">
                <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white p-1 shadow-sm">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#101522] text-lg font-bold text-white">
                    {testimonial.initials}
                  </div>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#232733] sm:text-base">
                      {testimonial.name}
                    </h3>
                    <div className="flex text-[#e60000]" aria-label="5 star rating">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" strokeWidth={1.5} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-sm italic text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4" aria-label="Testimonials pagination">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i)}
              aria-label={`Go to page ${i + 1}`}
              className={
                i === currentPage
                  ? "flex h-4 w-4 items-center justify-center border border-black p-[3px] transition-all duration-300 cursor-pointer bg-transparent"
                  : "h-2 w-2 bg-gray-400 transition-all duration-300 cursor-pointer hover:bg-gray-600 rounded-none border-none p-0"
              }
            >
              {i === currentPage && <span className="block h-full w-full bg-[#e60000]" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
