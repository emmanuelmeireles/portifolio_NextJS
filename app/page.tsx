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
          <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent from-se-600 via-indigo-500 to-purple-500 text-4xl font-bold to-sky-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400"
            >Emmanuel Meireles Silva
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">FullStack Software Developer
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-500">Pernambuco, BRA
            </p>
          </motion.div>

          <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
          >

            <button className="rounded-full bg-gradient-to-r from-rose-400 to-indigo-600 text-white transition- Transform hover:scale-105 duration-300 hover:from-rose-500 hover:to-indigo-700 px-6 py-3"> Resumo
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

        </main>

        <footer className="w-full py-6 bg-gray-900 text-white flex flex-col items-center justify-center gap-4">
          
          <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} - Todos os direitos reservados.
          </p>
            <div className="flex items-center gap-4">
        <Link 
          href="https://github.com/emmanuelmeireles" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-gray-400 hover:text-white transition-colors duration-200"
        >
          <FaGithub size={24} />
        </Link>
      </div>
      </footer>

      </div>
    </div>
  );
}
