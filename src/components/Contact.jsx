import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { ServiceNetwork } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const CONTACT_LINKS = [
  {
    label: "Correo",
    href: "mailto:lopezc222@hotmail.com",
    ariaLabel: "Enviar correo a lopezc222@hotmail.com",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/573165441337",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/juan-diego-lopez-carvajal-5079462bb/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Juan-Diego22",
    external: true,
  },
];

const Contact = () => {
  const formRef = useRef();
  const networkRef = useRef(null);
  const [networkVisible, setNetworkVisible] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const network = networkRef.current;
    if (!network) return undefined;
    if (!("IntersectionObserver" in window)) {
      setNetworkVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setNetworkVisible(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(network);
    return () => observer.disconnect();
  }, []);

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
    <div className='grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2'>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex h-full flex-col rounded-2xl border border-white/10 bg-primary/75 p-6 shadow-xl shadow-black/20 backdrop-blur-sm sm:p-8'
      >
        <p className={styles.sectionSubText}>Contacto</p>
        <h3 className={styles.sectionHeadText}>Ponte en contacto</h3>

        <div className='mt-6 grid grid-cols-4 gap-2'>
          {CONTACT_LINKS.map(({ label, href, external, ariaLabel }) => (
            <a
              key={label}
              href={href}
              aria-label={ariaLabel ?? label}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className='flex min-h-10 items-center justify-center rounded-lg border border-white/15 bg-tertiary/70 px-1 text-center text-[11px] font-medium text-secondary transition-colors hover:border-accent/70 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-2 sm:text-xs'
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href='/Hoja-de-vida.pdf'
          download
          className='mt-3 inline-flex w-fit items-center rounded-lg bg-accent px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
        >
          Descargar hoja de vida
        </a>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-8 flex flex-1 flex-col gap-5'
        >
          <label className='flex flex-col'>
            <span className='mb-2 font-medium text-white'>Nombre</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder='Escribe tu nombre'
              className='rounded-lg border border-white/15 bg-tertiary px-5 py-3 font-medium text-white outline-none placeholder:text-secondary focus:border-accent focus:ring-1 focus:ring-accent/70'
            />
          </label>
          <label className='flex flex-col'>
            <span className='mb-2 font-medium text-white'>
              Correo electrónico
            </span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder='Escribe tu correo electrónico'
              className='rounded-lg border border-white/15 bg-tertiary px-5 py-3 font-medium text-white outline-none placeholder:text-secondary focus:border-accent focus:ring-1 focus:ring-accent/70'
            />
          </label>
          <label className='flex flex-1 flex-col'>
            <span className='mb-2 font-medium text-white'>Mensaje</span>
            <textarea
              rows={5}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Escribe tu mensaje'
              className='min-h-[8rem] flex-1 resize-y rounded-lg border border-white/15 bg-tertiary px-5 py-3 font-medium text-white outline-none placeholder:text-secondary focus:border-accent focus:ring-1 focus:ring-accent/70'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='w-fit rounded-xl bg-accent px-8 py-3 font-bold text-primary shadow-md shadow-black/20 transition-colors hover:bg-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70'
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
        ref={networkRef}
        variants={slideIn("right", "tween", 0.2, 1)}
        className='relative h-[280px] w-full self-stretch overflow-visible rounded-2xl border border-white/10 bg-primary/50 sm:h-[360px] lg:h-full lg:min-h-[640px]'
      >
        <div className='pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(159,176,255,0.08),transparent_68%)]' />
        <ServiceNetwork isVisible={networkVisible} />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
