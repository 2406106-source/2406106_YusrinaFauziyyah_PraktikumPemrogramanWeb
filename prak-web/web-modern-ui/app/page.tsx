"use client";

import {
  ArrowUpRight,
  Mail,
  Code2,
  Palette,
  Layers,
  Sparkles,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Membangun website modern dengan desain responsif dan pengalaman pengguna yang nyaman.",
    category: "Development",
    icon: Code2,
    color: "from-violet-500 to-indigo-500",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Merancang tampilan antarmuka yang sederhana, menarik, dan mudah digunakan.",
    category: "Design",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
  },
  {
    number: "03",
    title: "Creative Projects",
    description:
      "Mengembangkan berbagai ide kreatif menjadi karya digital yang bermanfaat.",
    category: "Creative",
    icon: Layers,
    color: "from-cyan-500 to-blue-500",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080811] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(109,40,217,0.18),_transparent_55%)]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:60px_60px]" />

      {/* Navbar */}
      <nav className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <a href="#" className="text-xl font-bold tracking-tight">
          Yusrina<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>

        <a href="#contact">
          <Button
            variant="outline"
            className="border-violet-400/40 bg-violet-500/10 text-white hover:bg-violet-500/20 hover:text-white"
          >
            Let&apos;s Talk <ArrowUpRight className="ml-1 size-4" />
          </Button>
        </a>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[650px] max-w-6xl flex-col justify-center px-6 py-24"
      >
        <Spotlight className="-top-40 left-0 md:left-60" fill="#a78bfa" />

        <div className="relative z-10 max-w-3xl">
          <Badge
            variant="outline"
            className="mb-7 border-violet-400/40 bg-violet-500/10 px-4 py-2 text-violet-300"
          >
            <Sparkles className="mr-2 size-3" />
            Welcome to my creative space
          </Badge>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-violet-300">
            Hello, I&apos;m
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Yusrina
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Fauziyyah.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 md:text-lg">
            A creative student passionate about technology, web development,
            and modern digital experiences. I love turning ideas into
            meaningful digital creations.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects">
              <Button className="bg-violet-600 text-white hover:bg-violet-500">
                Explore My Work
                <ArrowUpRight className="ml-2 size-4" />
              </Button>
            </a>

            <a href="#about">
              <Button
                variant="outline"
                className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                More About Me
              </Button>
            </a>
          </div>

          <div className="mt-14 flex items-center gap-5">
            <a
            href="https://github.com/2406106-source/2406106_YusrinaFauziyyah_PraktikumPemrogramanWeb"
            target="_blank"
           rel="noopener noreferrer"
           aria-label="GitHub"
           className="text-zinc-500 transition hover:text-violet-400"
           >
            <FaGithub className="size-5" />
            </a>

            <a
              href="mailto:2406106@itg.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition hover:text-violet-400"
            >
              <FaLinkedinIn className="size-5" />
            </a>

            <a
              href="mailto:hello@example.com"
              aria-label="Email"
              className="text-zinc-500 transition hover:text-violet-400"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-12 right-10 hidden h-64 w-64 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/5 md:flex">
          <div className="absolute inset-5 rounded-full border border-dashed border-violet-400/30" />
          <div className="absolute inset-12 rounded-full border border-violet-400/20" />
          <Code2 className="size-20 text-violet-300/70" />
          <div className="absolute right-8 top-8 size-3 rounded-full bg-fuchsia-400 shadow-[0_0_20px_#e879f9]" />
          <div className="absolute bottom-10 left-8 size-2 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              About Me
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Creativity meets
              <span className="text-violet-400"> technology.</span>
            </h2>
          </div>

          <div>
            <p className="leading-8 text-zinc-400">
              Saya adalah mahasiswa yang memiliki ketertarikan pada dunia
              teknologi dan pengembangan web. Saya senang mempelajari hal baru,
              mengeksplorasi desain antarmuka, serta mengembangkan kemampuan
              melalui berbagai proyek digital.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              <Badge variant="secondary">HTML</Badge>
              <Badge variant="secondary">CSS</Badge>
              <Badge variant="secondary">JavaScript</Badge>
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">Next.js</Badge>
              <Badge variant="secondary">UI Design</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="relative z-10 border-t border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              My Works
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Selected Projects
            </h2>
            <p className="mt-4 max-w-xl text-zinc-400">
              A collection of interests and creative areas that I continue to
              explore and develop.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <AnimatedCard key={project.number}>
                  <Card className="group h-full border-white/10 bg-[#11111d] text-white transition duration-300 hover:border-violet-400/40 hover:bg-[#171729]">
                    <CardHeader>
                      <div className="mb-7 flex items-center justify-between">
                        <span className="text-sm text-zinc-500">
                          / {project.number}
                        </span>

                        <div
                          className={`rounded-xl bg-gradient-to-br ${project.color} p-3`}
                        >
                          <Icon className="size-5 text-white" />
                        </div>
                      </div>

                      <Badge
                        variant="outline"
                        className="w-fit border-violet-400/30 text-violet-300"
                      >
                        {project.category}
                      </Badge>

                      <CardTitle className="mt-4 text-xl">
                        {project.title}
                      </CardTitle>

                      <CardDescription className="leading-7 text-zinc-400">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center text-sm font-medium text-violet-300 transition group-hover:text-fuchsia-300">
                        Explore more
                        <ArrowUpRight className="ml-2 size-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative z-10 border-t border-white/10"
      >
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <Sparkles className="mx-auto mb-6 size-8 text-violet-400" />

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Let&apos;s create something
            <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              amazing together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg leading-8 text-zinc-400">
            Have an idea, project, or opportunity? Feel free to reach out.
            I would love to connect with you.
          </p>

          <a href="mailto:hello@example.com">
            <Button className="mt-9 bg-violet-600 px-7 text-white hover:bg-violet-500">
              <Mail className="mr-2 size-4" />
              Contact Me
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row">
          <p>© 2026 Yusrina Fauziyyah. All rights reserved.</p>
          <p>Designed with creativity and passion.</p>
        </div>
      </footer>
    </main>
  );
}