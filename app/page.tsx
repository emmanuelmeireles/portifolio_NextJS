"use client"
import Image from "next/image";
import pp from '../public/eu.jpg'
import ThemeToggle from "./theme-toggle";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-xl px-4 py-20">

        <motion.header 
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}

        className="flex items-center justify-between mb-12">
          <div className="w-30 h-30 rounded-full overflow-hidden relative">
            <Image src={pp} alt="Profile Picture" className="cursor-pointer transition-all duration-300 hover:scale-110"></Image>
          </div>
          <ThemeToggle />
        </motion.header>

        <main className="space-y-10">
          <section className="space-y-10">
          <motion.div
          initial={{ opacity: 0, x:100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-1"
          >
            <h1 className="text-4xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-300 too-sky-500 bg-clip-text text-transparent incline-block"
            >Emmanuel Meireles Silva
            </h1>
            <p className="text-gray-600 dark:text-gray-400">FullStack Software Developer
            </p>
            <p className="text-gray-600 dark:text-gray-400">Pernambuco, BRA
            </p>
          </motion.div>

          <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-3"
          >
            <h2 className="text-lg font-semibold"> Building Scalable Web Applications (React, Next.js, Node.js) and Mobile Applications (React Native) with a focus on clean code, performance optimization, and user experience.</h2>

            <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2x1"> Passionate about technology, constantly learning and exploring new tools and frameworks to stay up-to-date with the latest trends in software development.
            
            <span className="text-black dark:text-white"> Certificaçoes </span> and {"ipsum lorem"}
            <span className="text-black dark:text-white"> Certificaçoes </span>and {"ipsum lorem"}
            <span className="text-black dark:text-white"> Certificaçoes </span>and {"ipsum lorem"}
            <span className="text-black dark:text-white"> Python ans microservices </span>and {"ipsum lorem"}
            </p>
            <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2x1"> Passionate about technology, constantly learning and exploring new tools and frameworks to stay up-to-date with the latest trends in software development.
            </p>
            
          </motion.div>

          <motion.div
          initial={{ opacity: 0, x:-100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
          >

            <button className="rounded-full bg-gradient-to-r from-rose-400 to-indigo-600 text-white transition- Transform hover:scale-105 duration-300 hover:from-rose-500 hover:to-indigo-700 px-4 py-1"> Resumo
            </button>

              <Link href="https://github.com/emmanuelmeireles" className="text-grey-600 dark:text-gray-400 hover:text-Black dark:hover:text-white transition-colors">
                <FaGithub className="w-6 h-6" />
              </Link>
              <Link href="https://www.linkedin.com/in/meirelesemmanuel/" className="text-grey-600 dark:text-gray-400 hover:text-Black dark:hover:text-white transition-colors">
                <FaLinkedin className="w-6 h-6" />
              </Link>
              <Link href="https://www.instagram.com/emmanuelmeirelesdev/" className="text-grey-600 dark:text-gray-400 hover:text-Black dark:hover:text-white transition-colors">
                <FaInstagram className="w-6 h-6" />
              </Link>
          </motion.div>
          </section>
           
          <motion.section
          initial={{ opacity: 0, y:100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-500 too-sky-500 bg-clip-text text-transparent incline-block">Experiencias</h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                  <p className="font-medium">Desenvolvedor Frontend</p>
                  <p className="text-blue-600 dark:text-blue-400">Empresa XYZ</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Desenvolvimento de aplicações web responsivas e interativas, utilizando tecnologias modernas de frontend.
              </p>
            </div>
          </motion.section>

          <motion.section>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                  <p className="font-medium">Desenvolvedor Frontend</p>
                  <p className="text-blue-600 dark:text-blue-400">Empresa XYZ</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Desenvolvimento de aplicações web responsivas e interativas, utilizando tecnologias modernas de frontend.
              </p>
            </div>
          </motion.section>

          <motion.section>       
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                  <p className="font-medium">Desenvolvedor Frontend</p>
                  <p className="text-blue-600 dark:text-blue-400">Empresa XYZ</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Desenvolvimento de aplicações web responsivas e interativas, utilizando tecnologias modernas de frontend.
              </p>
            </div>
          </motion.section>

        <motion.section 
        initial={{ opacity: 0, y:100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
          <h2 className="text-3xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-500 too-sky-500 bg-clip-text text-transparent incline-block">Educação</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                <p className="font-medium">Tecnologo em Sistemas Para internet</p>
                <p className="text-blue-600 dark:text-blue-400">Universidade Católica de Pernambuco</p>
              </div>
            </div>
            <p className="text-grey-600 dark:text-grey-400">
              Conclusão do curso de Bacharelado em Ciência da Computação, com foco em desenvolvimento de software e tecnologias web.
            </p>
          </div>
        </motion.section>
        </main>
        
      <footer>
         
      </footer>

      </div>
    </div>
  );
}
