import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  demo_link,
  featured,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className={`bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full ${
          featured ? "ring-1 ring-accent" : ""
        }`}
      >
        <div className='relative w-full h-[230px] overflow-hidden rounded-2xl bg-primary'>
          <img
            src={image}
            alt={`Captura de ${name}`}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = "/projects/placeholder.svg";
            }}
            className='w-full h-full object-contain'
          />

          {featured && (
            <span className='absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary'>
              Destacado
            </span>
          )}
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p key={`${name}-${tag}`} className='text-[14px] text-secondary'>
              #{tag}
            </p>
          ))}
        </div>

        <div className='mt-5 flex flex-wrap gap-3'>
          <a
            href={source_code_link}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-lg bg-accent px-4 py-2 text-sm font-bold text-primary'
          >
            Código
          </a>
          {demo_link && (
            <a
              href={demo_link}
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-lg border border-secondary px-4 py-2 text-sm font-bold text-secondary'
            >
              Demo
            </a>
          )}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>Selección profesional</p>
        <h2 className={`${styles.sectionHeadText}`}>Proyectos</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Proyectos desarrollados con distintas tecnologías. Consulta el código
          fuente y visita la demo cuando esté disponible.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
