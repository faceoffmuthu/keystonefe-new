import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import {
  serviceimg1,
  serviceimg2,
  serviceimg3,
  serviceimg4,
  serviceimg5,
  serviceimg6,
  serviceimg7,
  serviceimg8,
} from '../../assets/images';
import {
  serviceicon1,
  serviceicon2,
  serviceicon3,
  serviceicon4,
  serviceicon5,
  serviceicon6,
  serviceicon7,
  serviceicon8,
} from '../../assets/images/servicepage/icons';

const services = [
  {
    title: 'Industrial Automation',
    description:
      'We offer end-to-end automation design, integration, and commissioning services tailored for industrial and process environments. Our solutions enhance operational efficiency, improve accuracy, and reduce downtime across industries.',
    image: serviceimg1,
    icon: serviceicon1,
  },
  {
    title: 'Control Panel Design & Assembly',
    description:
      'From single-loop controllers to multi-tier MCCs, our panels are engineered to perform. We focus on neat wiring, functional layout, and full lifecycle support — from design to installation and beyond.',
    image: serviceimg2,
    icon: serviceicon2,
  },
  {
    title: 'Cable Management & Accessories',
    description:
      'Proper cable management not only improves aesthetics but also ensures compliance, safety, and long-term reliability. We support OEMs and system integrators with globally approved cable routing systems.',
    image: serviceimg3,
    icon: serviceicon3,
  },
  {
    title: 'Sensors & Field Devices Integration',
    description:
      'Whether you’re monitoring pressure, proximity, light, or motion, our sensor integration services ensure your machines respond accurately and reliably in real time.',
    image: serviceimg4,
    icon: serviceicon4,
  },
  {
    title: 'Power Supply & Energy Management',
    description:
      'Powering your systems with the right components prevents downtime, ensures safety, and keeps you compliant. We help you manage energy more intelligently.',
    image: serviceimg5,
    icon: serviceicon5,
  },
  {
    title: 'Enclosure & Cabinet Solutions',
    description:
      'Your electrical infrastructure is only as safe as the enclosure that protects it. Our enclosure systems are designed for harsh industrial environments, ensuring safety, accessibility, and longevity.',
    image: serviceimg6,
    icon: serviceicon6,
  },
    {
    title: 'Electrical Components Supply',
    description:
      'We simplify procurement for your control panel needs — providing quality-assured components backed by application knowledge and fast availability.',
    image: serviceimg7,
    icon: serviceicon7,
    iconClassName: 'h-12 w-12',
  },
    {
    title: 'OEM & Custom Engineering Solutions',
    description:
      'When off-the-shelf doesn’t fit, our custom engineering service fills the gap — with prototyping, sourcing, and solution engineering that fits your product.',
    image: serviceimg8,
    icon: serviceicon8,
    iconClassName: 'h-24 w-24',
  },
];

const ServicesSection = () => {
  return (
    <section className="w-full bg-white px-4 py-12 font-montserrat sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="group relative border border-gray-200 bg-white shadow-[10px_10px_0_0_rgba(0,0,0,0.13)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#e60000]"
          >
            <div className="relative h-52 overflow-hidden sm:h-56 lg:h-[255px]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute left-5 top-5 flex h-16 w-16 items-center justify-center bg-white shadow-md">
                <img
                  src={service.icon}
                  alt=""
                  className={`${service.iconClassName || 'h-10 w-10'} object-contain`}
                />
              </div>
              <div className="absolute bottom-0 right-0 h-0 w-0 border-b-[18px] border-l-[18px] border-b-white border-l-transparent" />
            </div>

            <div className="px-7 py-7 sm:px-8">
              <h2 className="text-xl font-bold leading-snug text-black sm:text-[22px]">
                {service.title}
              </h2>
              <div className="mt-4 flex items-center">
                <span className="h-px w-20 bg-[#e60000]" />
                <span className="h-px flex-1 bg-gray-200" />
              </div>
              <p className="mt-4 overflow-hidden text-[15px] leading-7 text-gray-600 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4]">
                {service.description}
              </p>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-black transition-colors hover:text-[#e60000]"
              >
                Read More
                <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center text-[#e60000]">
                  <Plus
                    className="absolute h-4 w-4 transition-all duration-300 group-hover:scale-75 group-hover:opacity-0"
                    strokeWidth={3}
                  />
                  <ArrowRight
                    className="absolute h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    strokeWidth={2.5}
                  />
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;

