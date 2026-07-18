import React, { useState } from 'react';
import {
  projectimg1,
  projectimg2,
  projectimg3,
  projectimg4,
  projectimg5,
  projectimg6,
  projectimg7,
  projectimg8,
} from '../../assets/images';
import {
  projecticon1,
  projecticon2,
  projecticon3,
  projecticon4,
  projecticon5,
  projecticon6,
  projecticon7,
} from '../../assets/images/servicepage/icons';

const projectCategories = [
  { label: 'All Project', icon: projecticon1 },
  { label: 'Agriculture', icon: projecticon2 },
  { label: 'Chemical', icon: projecticon3 },
  { label: 'Construction', icon: projecticon4 },
  { label: 'Factory', icon: projecticon5 },
  { label: 'Interios', icon: projecticon6 },
  { label: 'Oil & Gas', icon: projecticon7 },
];

const projects = [
  { title: 'Industrial Construction', image: projectimg1, category: 'Construction' },
  { title: 'Factory Automation', image: projectimg2, category: 'Factory' },
  { title: 'Structural Systems', image: projectimg3, category: 'Construction' },
  { title: 'Interior Infrastructure', image: projectimg4, category: 'Interios' },
  { title: 'Agriculture Processing', image: projectimg5, category: 'Agriculture' },
  { title: 'Chemical Plant Support', image: projectimg6, category: 'Chemical' },
  { title: 'Oil & Gas Controls', image: projectimg7, category: 'Oil & Gas' },
  { title: 'Manufacturing Services', image: projectimg8, category: 'Factory' },
];

const LatestProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All Project');

  const filteredProjects = activeCategory === 'All Project'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="relative isolate overflow-hidden bg-[#17181d] px-4 py-14 font-montserrat text-white sm:px-6 md:py-18 lg:px-8 lg:py-20">
      <div
        className="absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 15% 10%, transparent 0 26%, rgba(255,255,255,0.12) 27%, transparent 28% 34%, rgba(255,255,255,0.08) 35%, transparent 36%), radial-gradient(ellipse at 88% 22%, transparent 0 20%, rgba(255,255,255,0.11) 21%, transparent 22% 30%, rgba(255,255,255,0.07) 31%, transparent 32%), radial-gradient(ellipse at 35% 86%, transparent 0 18%, rgba(255,255,255,0.1) 19%, transparent 20% 29%, rgba(255,255,255,0.07) 30%, transparent 31%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-wide text-white sm:text-4xl lg:text-[42px]">
            Our Latest Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-6 text-white/70 sm:text-[15px]">
            All functions including supply chain, value chain, project
            scheduling, manufacturing, services and spares, technology, R&D,
            etc. are integrated to give a complete solutions package.
          </p>
          <div className="mx-auto mt-7 flex max-w-[296px] items-center justify-center">
            <span className="h-px flex-1 bg-white/45" />
            <span className="h-[3px] w-24 bg-[#e60000]" />
            <span className="h-px flex-1 bg-white/45" />
          </div>
        </div>

        <div className="mt-10 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex w-max min-w-full justify-start sm:justify-center">
            {projectCategories.map((category) => {
              const isActive = category.label === activeCategory;

              return (
                <button
                  key={category.label}
                  type="button"
                  onClick={() => setActiveCategory(category.label)}
                  className={`flex h-14 shrink-0 items-center gap-3 border-0 px-5 text-sm sm:text-base font-bold transition-colors duration-300 sm:px-6 ${isActive
                      ? 'bg-[#e60000] text-white'
                      : 'bg-[#3a3a3f] text-white/85 hover:bg-[#4a4a50] hover:text-white'
                    }`}
                >
                  <img
                    src={category.icon}
                    alt=""
                    className={`h-6 w-6 object-contain ${isActive ? 'brightness-0 invert' : 'opacity-65'}`}
                  />
                  <span className="whitespace-nowrap">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

       <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-10">
  {filteredProjects.slice(0, 4).map((project) => (
    <article
      key={project.title}
      className="group relative h-[260px] overflow-hidden bg-[#24252b] sm:h-[280px] lg:h-[345px]"
    >
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </article>
  ))}
</div>

        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="inline-flex min-h-12 items-center justify-center border border-white/20 bg-white px-8 text-xs font-extrabold uppercase tracking-[0.16em] text-[#17181d] transition-colors hover:bg-[#e60000] hover:text-white sm:px-9"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default LatestProjectsSection;
