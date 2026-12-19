import React from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <>
      <h2 className='text-white font-black text-center text-[30px] sm:text-[40px] mb-12'>
        Tecnologías
      </h2>
      <div className='flex flex-row flex-wrap justify-center gap-10'>
        {technologies.map((technology) => (
          <div
            className='w-28 flex flex-col items-center gap-2'
            key={technology.name}
          >
            <div className='w-28 h-28'>
              <BallCanvas icon={technology.icon} />
            </div>
            <span className='text-secondary text-center text-sm'>
              {technology.name}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "technologies");
