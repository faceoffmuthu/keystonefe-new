import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Minus,
} from 'lucide-react';
import {
  servicedetailsleftsideimg,
  servicedetailsrightsideimg,
} from '../../assets/images';
import {
  servicesList,
  serviceDataMap,
  brochures,
  contactDetails,
  commonServiceData,
} from '../../data/ServiceDetailsData';

const ServiceDetailsContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fallback to 'industrial-automation' if the id is not found in the map
  const currentService = serviceDataMap[id] || serviceDataMap['industrial-automation'];
  const dynamicServiceData = currentService.data;
  const currentSliderImages = currentService.images;

  const [currentImage, setCurrentImage] = useState(0);
  const [activeSolution, setActiveSolution] = useState(dynamicServiceData.solutionTabs[0].label);
  const [activeIncluded, setActiveIncluded] = useState(dynamicServiceData.includedItems[0].question);

  // Reset state and scroll to top when the service changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSolution(dynamicServiceData.solutionTabs[0].label);
    setActiveIncluded(dynamicServiceData.includedItems[0].question);
    setCurrentImage(0);
  }, [id, dynamicServiceData]);

  const showPreviousImage = () => {
    setCurrentImage((index) => (index === 0 ? currentSliderImages.length - 1 : index - 1));
  };

  const showNextImage = () => {
    setCurrentImage((index) => (index === currentSliderImages.length - 1 ? 0 : index + 1));
  };

  const selectedSolution = dynamicServiceData.solutionTabs.find((tab) => tab.label === activeSolution) || dynamicServiceData.solutionTabs[0];

  return (
    <section className="w-full bg-white px-4 py-8 font-montserrat sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
        <aside className="border border-gray-200 bg-white lg:self-start">
          <div className="bg-[#17171d] px-5 py-5 sm:px-6">
            <h2 className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              {commonServiceData.ourServicesTitle}
            </h2>
          </div>

          <nav aria-label="Service details navigation">
            {servicesList.map((serviceItem) => {
              const isActive = serviceItem.slug === (id || 'industrial-automation');

              return (
                <button
                  key={serviceItem.slug}
                  type="button"
                  onClick={() => navigate(`/services/${serviceItem.slug}`)}
                  className={`block min-h-[56px] w-full border-0 border-b border-gray-200 px-5 text-left text-base font-medium transition-colors duration-300 last:border-b-0 sm:min-h-[60px] sm:px-6 sm:text-lg ${
                    isActive
                      ? 'bg-[#e60000] text-white'
                      : 'bg-white text-[#050914] hover:bg-gray-50 hover:text-[#e60000]'
                  }`}
                >
                  {serviceItem.title}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="relative h-[220px] min-w-0 overflow-hidden bg-[#17171d] sm:h-[300px] md:h-[400px] lg:h-[460px] xl:h-[540px]">
          <img
            src={currentSliderImages[currentImage].src}
            alt={currentSliderImages[currentImage].alt}
            className="h-full w-full object-cover"
          />

          <div className="absolute bottom-0 left-0 flex">
            <button
              type="button"
              onClick={showPreviousImage}
              aria-label="Show previous service image"
              className="flex h-12 w-12 items-center justify-center border-0 bg-[#17171d] text-white transition-colors hover:bg-[#2a2a31] sm:h-14 sm:w-14"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={showNextImage}
              aria-label="Show next service image"
              className="flex h-12 w-12 items-center justify-center border-0 bg-[#e60000] text-white transition-colors hover:bg-[#bd0000] sm:h-14 sm:w-14"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={3} />
            </button>
          </div>
        </div>

        <aside className="order-last border border-gray-200 bg-white lg:order-none lg:self-start">
          <div className="bg-[#17171d] px-5 py-5 sm:px-6">
            <h3 className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              {commonServiceData.brochure.title}
            </h3>
          </div>
          <div className="px-5 py-6 sm:px-6">
            <p className="max-w-[320px] text-xs leading-6 text-gray-600 sm:text-sm">
              {commonServiceData.brochure.description}
            </p>

            <div className="mt-6 space-y-3">
              {brochures.map((brochure) => (
                <a
                  key={brochure.label}
                  href="#"
                  className="flex min-h-10 w-full items-center justify-between gap-3 bg-[#e60000] px-4 text-xs font-extrabold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#17171d] sm:min-h-12"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <FileText className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span className="truncate">{brochure.label}</span>
                  </span>
                  <span className="shrink-0 tracking-normal">{brochure.size}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 lg:pt-3">
          <h2 className="text-2xl font-extrabold leading-tight text-[#050914] sm:text-3xl lg:text-4xl">
            {dynamicServiceData.content.help.title}
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7 lg:max-w-[900px]">
            {dynamicServiceData.content.help.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>

        <aside className="order-last relative isolate overflow-hidden bg-[#17171d] text-white lg:order-none lg:self-start">
          <img
            src={servicedetailsleftsideimg}
            alt=""
            className="absolute bottom-16 right-0 -z-10 w-36 opacity-20 sm:w-44"
          />
          <div className="px-5 pb-6 pt-8 sm:px-6 sm:pb-7 lg:px-6 xl:px-6">
            <h2 className="max-w-[300px] text-xl font-extrabold uppercase leading-tight tracking-[0.08em] sm:text-2xl">
              {commonServiceData.contact.title}
            </h2>
            <p className="mt-4 max-w-[320px] text-xs font-medium leading-6 sm:text-sm">
              {commonServiceData.contact.description}
            </p>

            <span className="mt-7 block h-[3px] w-24 bg-white/35" />

            <div className="mt-7 space-y-4">
              {contactDetails.map(({ icon: Icon, text }) => (
                <a
                  key={text}
                  href="#"
                  className="flex items-start gap-3 text-xs font-bold text-white transition-colors hover:text-white/80 sm:text-sm"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 fill-white text-white" strokeWidth={2.5} />
                  <span className="min-w-0 break-words">{text}</span>
                </a>
              ))}
            </div>
          </div>

          <a
            href="#"
            className="flex min-h-14 items-center justify-center bg-[#e60000] px-6 text-center text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#bd0000] sm:text-sm"
          >
            {commonServiceData.contact.buttonText}
          </a>
        </aside>

        <div className="min-w-0 border-b border-gray-200 pb-8 lg:pt-1">
          <h2 className="text-xl font-extrabold leading-tight text-[#050914] sm:text-2xl lg:text-3xl">
            {dynamicServiceData.content.stats.title}
          </h2>
          <p className="mt-4 max-w-[970px] text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
            {dynamicServiceData.content.stats.description}
          </p>

          <div className="mt-8 overflow-x-auto pb-2">
            <img
              src={servicedetailsrightsideimg}
              alt="Stats and charts comparing industrial performance across months"
              className="h-auto min-w-[640px] max-w-none lg:min-w-0 lg:w-full"
            />
          </div>
        </div>

        <div className="min-w-0 border-b border-gray-200 pb-10 lg:col-start-2">
          <h2 className="text-2xl font-extrabold leading-tight text-[#050914] sm:text-3xl lg:text-4xl">
            {dynamicServiceData.content.solutions.title}
          </h2>
          <p className="mt-5 max-w-[970px] text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
            {dynamicServiceData.content.solutions.description}
          </p>

          <ul className="mt-6 space-y-4">
            {dynamicServiceData.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-4 text-sm leading-6 text-[#050914] sm:text-base">
                <span className="mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center bg-[#ffe2e2]">
                  <span className="h-1.5 w-1.5 bg-[#e60000]" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border border-gray-200 bg-white">
            <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Solutions tabs">
              {dynamicServiceData.solutionTabs.map((tab) => {
                const isActive = tab.label === activeSolution;

                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSolution(tab.label)}
                    className={`min-h-12 min-w-[170px] flex-1 border-0 border-r border-gray-200 px-4 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors last:border-r-0 sm:min-h-[50px] sm:text-sm ${
                      isActive
                        ? 'bg-white text-[#050914]'
                        : 'bg-[#fafafa] text-[#050914] hover:bg-white hover:text-[#e60000]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                {selectedSolution.content}
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 lg:col-start-2">
          <h2 className="text-2xl font-extrabold leading-tight text-[#050914] sm:text-3xl lg:text-4xl">
            {dynamicServiceData.content.included.title}
          </h2>

          <div className="mt-8 border border-gray-200 bg-white">
            {dynamicServiceData.includedItems.map((item) => {
              const isActive = item.question === activeIncluded;

              return (
                <article key={item.question} className="border-b border-gray-200 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setActiveIncluded(isActive ? '' : item.question)}
                    className={`flex min-h-12 w-full items-center justify-between gap-4 border-0 px-4 text-left text-sm font-extrabold transition-colors sm:min-h-[56px] sm:px-6 sm:text-base ${
                      isActive ? 'bg-[#e60000] text-white' : 'bg-white text-[#050914] hover:bg-gray-50'
                    }`}
                    aria-expanded={isActive}
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center transition-all duration-300 ${
                        isActive ? 'text-white rotate-180' : 'bg-[#e60000] text-white rotate-0'
                      }`}
                    >
                      {isActive ? <Minus className="h-5 w-5 transition-all duration-300" strokeWidth={3} /> : <Plus className="h-5 w-5 transition-all duration-300" strokeWidth={3} />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 py-4 sm:px-6 sm:py-5">
                        <p className="max-w-[880px] text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailsContent;
