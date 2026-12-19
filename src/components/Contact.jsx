import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Juan Diego Lopez",
          from_email: form.email,
          to_email: "lopezc222@hotmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setForm({
        name: "",
        email: "",
        message: "",
      });
      setSubmitStatus({
        type: "success",
        message: "Mensaje enviado correctamente. Gracias por contactarme.",
      });
    } catch (error) {
      console.error(error);
      setSubmitStatus({
        type: "error",
        message: "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Contacto</p>
        <h3 className={styles.sectionHeadText}>Ponte en contacto</h3>

        <div className='mt-6 flex flex-col gap-3 text-secondary'>
          <a href='mailto:lopezc222@hotmail.com' className='hover:text-white'>
            Correo: lopezc222@hotmail.com
          </a>
          <a
            href='https://wa.me/573165441337'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-white'
          >
            WhatsApp
          </a>
          <a
            href='https://www.linkedin.com/in/juan-diego-lopez-carvajal-5079462bb/'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-white'
          >
            LinkedIn
          </a>
          <a
            href='https://github.com/Juan-Diego22'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-white'
          >
            GitHub
          </a>
        </div>

        <a
          href='/Hoja-de-vida.pdf'
          download
          className='mt-6 inline-block w-fit rounded-xl bg-accent px-6 py-3 font-bold text-primary'
        >
          Descargar hoja de vida
        </a>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Nombre</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder='Escribe tu nombre'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>
              Correo electrónico
            </span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder='Escribe tu correo electrónico'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Mensaje</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Escribe tu mensaje'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            className='bg-accent py-3 px-8 rounded-xl outline-none w-fit text-primary font-bold shadow-md shadow-primary'
          >
            {loading ? "Enviando..." : "Enviar"}
          </button>
          {submitStatus && (
            <p
              role={submitStatus.type === "error" ? "alert" : "status"}
              className={`text-sm ${
                submitStatus.type === "success" ? "text-accent" : "text-red-300"
              }`}
            >
              {submitStatus.message}
            </p>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
