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
              initial={{ opacity: 0, x: 100 }}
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
              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl leading-relaxed">
                <span className="text-black dark:text-white font-semibold">Desenvolvedor Front-end Júnior</span> com foco no ecossistema{' '}
                <span className="text-black dark:text-white font-medium">React, React Native e Next.js</span>, atuando no desenvolvimento de aplicações multiplataforma (web e mobile), deploy na{' '}
                <span className="text-black dark:text-white font-medium">Vercel</span>, integração com{' '}
                <span className="text-black dark:text-white font-medium">APIs REST</span> e entrega de interfaces acessíveis, intuitivas e de alta performance. Possuo também experiência complementar com{' '}
                <span className="text-black dark:text-white font-medium">Java, Flutter e Dart</span>.
              </p>

              <p className="text-gray-600 text-sm dark:text-gray-400 max-w-2xl leading-relaxed mt-3">
                Em transição da <span className="text-black dark:text-white font-medium">Arquitetura e Urbanismo para a Tecnologia</span>, trago forte senso de design, organização visual e foco em{' '}
                <span className="text-black dark:text-white font-medium">UI/UX</span>, aplicando essa bagagem em projetos reais e residências de software com empresas como{' '}
                <span className="text-black dark:text-white font-medium">Claro, NTT DATA e Accenture</span>.
              </p>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4"
            >
              {/* Botão Integrado: Visualizar em Nova Aba + Download */}

              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-rose-400 to-indigo-600 p-[1px] shadow-sm transition-all duration-300 hover:scale-105">

                {/* Visualizar em Nova Aba */}
                <a
                  href="/curriculo.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-l-full bg-gradient-to-r from-rose-400 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:from-rose-500 hover:to-indigo-700"
                  title="Abrir currículo em outra aba"
                >
                  <span>Currículo</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-3.5 h-3.5 opacity-90"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h4a.75.75 0 010 1.5h-4z"
                      clipRule="evenodd"
                    />
                    <path
                      fillRule="evenodd"
                      d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>

                {/* Linha Divisoria */}

                <div className="h-4 w-[1px] bg-white/30" />

                {/* Para que o Visualizador Baixe meu curriculo */}
                <a
                  href="/curriculo.pdf"
                  download="Emmanuel_Meireles_Curriculo.pdf"
                  className="inline-flex items-center justify-center rounded-r-full bg-gradient-to-r from-indigo-600 to-indigo-600 px-2.5 py-1.5 text-white transition-colors hover:from-indigo-700 hover:to-indigo-700"
                  title="Baixar PDF direto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-3.5 h-3.5"
                  >
                    <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                    <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                  </svg>
                </a>
              </div>

              {/*Redes Sociais*/}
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
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Experiencias</h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Março 2025 | Julho de 2025, 2026</p>
                  <p className="font-medium">Desenvolvedor FullStack</p>
                  <p className="text-blue-600 dark:text-blue-400"> Claro & Porto Digital</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Atuação no desenvolvimento de aplicação multiplataforma com React Native e React, adaptando interfaces responsivas para a web com Tailwind CSS, aliada à modelagem de dados e consultas SQL em PostgreSQL, apoio na elaboração de testes automatizados com Java e versionamento colaborativo de código via Git/GitHub
              </p>
            </div>
          </motion.section>

          <motion.section>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300"> Fevereiro 2024 |Junho 2024</p>
                  <p className="font-medium">Desenvolvedor FullStack</p>
                  <p className="text-blue-600 dark:text-blue-400">NTT DATA & Porto Digital</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Atuação no desenvolvimento de aplicações front-end e dashboards interativos para visualização dinâmica de dados, integrada à manipulação de banco de dados MySQL, consumo de APIs REST e atuação em squad ágil (Scrum/Kanban) com entregas contínuas e versionamento colaborativo via Git/GitHub.
              </p>
            </div>
          </motion.section>

          <motion.section>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                  <p className="font-medium">Desenvolvedor FullStack</p>
                  <p className="text-blue-600 dark:text-blue-400">Accenture & Porto Digital</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Atuação no desenvolvimento de solução mobile multiplataforma com Flutter adaptada para a web, construção de interfaces com React e Tailwind CSS, aliada à modelagem e gestão de banco de dados relacional com SQL e MySQL, rotinas de integração em Java e colaboração técnica em time ágil.
              </p>
            </div>
          </motion.section>

          <motion.section>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho, 2026</p>
                  <p className="font-medium">Projetista</p>
                  <p className="text-blue-600 dark:text-blue-400">ADEPE – Agência de desenvolvimento econômico de Pernambuco</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Atuação no suporte técnico e avaliação de projetos e levantamentos utilizando AutoCAD e ArchiCAD, com foco em processos de regularização fundiária, desmembramento e remembramento, aplicando análise crítica, conferência e estruturação de dados técnicos e espaciais.
              </p>
            </div>
          </motion.section>

          <motion.section>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Fevereiro 2015 | Março 2017</p>
                  <p className="font-medium">Serviço Voluntário</p>
                  <p className="text-blue-600 dark:text-blue-400">ABIJCSUD</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Liderança e capacitação em serviço voluntário em tempo integral, com trajetória progressiva como Treinador, Líder Distrital, Líder Regional e Assistente de Presidente; responsável pela mentoria contínua, gestão de pessoas e condução de reuniões estratégicas para equipes de 20 a 24 representantes voluntários, com forte atuação em desenvolvimento humano, comunicação interpessoal, alinhamento de metas e resolução de conflitos..
              </p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Educação</h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho 2023 | Dezembro 2025</p>
                  <p className="font-medium">Tecnologo em Sistemas Para internet</p>
                  <p className="text-blue-600 dark:text-blue-400">Universidade Católica de Pernambuco (UNICAP)
                  </p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Conclusão do curso Tecnologo em Sistemas para Internet, com foco em desenvolvimento de software e tecnologias web.
              </p>
            </div>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho 2020 | Julho 2027</p>
                  <p className="font-medium">Arquitetura e Urbanismo</p>
                  <p className="text-blue-600 dark:text-blue-400">FBV Wyden</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Cursando Bacharelado em Arquitetura e Urbanismo, com formação voltada ao desenvolvimento de projetos arquitetônicos, planejamento urbano, design de espaços e aplicação de soluções técnicas e sustentáveis para o ambiente construído.
              </p>
            </div>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300">Julho 2026 | Dezembro 2027</p>
                  <p className="font-medium">Técnico em Desenvolvimento de Sistemas</p>
                  <p className="text-blue-600 dark:text-blue-400">ETE Porto Digital</p>
                </div>
              </div>
              <p className="text-grey-600 dark:text-grey-400">
                Cursando Técnico em Desenvolvimento de Sistemas na ETE Porto Digital, com formação voltada ao desenvolvimento de software, análise de sistemas, programação, banco de dados e aplicação de soluções tecnológicas para ambientes digitais.
              </p>
            </div>
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-1"
          >
            <h2 className="text-3xl font-semibold bg-gradient-to-r from-rose-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent inline-block">Idiomas</h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300"></p>
                  <p className="font-medium">B1 Intermediario</p>
                  <p className="text-blue-600 dark:text-blue-400"> Instituto Brasileiro de Linguas - IBL </p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-grey-500 dark:text-grey-300"></p>
                  <p className="font-medium"> Espanhol - Avançado</p>
                  <p className="text-blue-600 dark:text-blue-400"> Instituto Brasileiro de Linguas - IBL</p>
                </div>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}
