"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const iconSrc = "/LH_LOGO.svg";

const heroNavLinks = [
  { label: "Work", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const galleryTabs = [
  { value: "graphicdesign", label: "Graphic Design" },
  { value: "illustration", label: "Illustration" },
  { value: "uiux", label: "UI/UX" },
];

const subNavLinks = galleryTabs.map((tab) => ({
  label: tab.label,
  href: `#gallery-${tab.value}`,
}));

const galleryItems = [
  {
    id: "graphicdesign-1",
    category: "graphicdesign",
    title: "Poster Series for Avant Studio",
    description: "Large-format promotional graphics",
    href: "#",
  },
  {
    id: "graphicdesign-2",
    category: "graphicdesign",
    title: "Brand Identity Refresh",
    description: "Modular visual system for a boutique agency",
    href: "#",
  },
  {
    id: "graphicdesign-3",
    category: "graphicdesign",
    title: "Editorial Layout Concepts",
    description: "Magazine spreads exploring typography",
    href: "#",
  },
  {
    id: "illustration-1",
    category: "illustration",
    title: "Narrative Illustration Series",
    description: "Chapter artwork for an indie game",
    href: "#",
  },
  {
    id: "illustration-2",
    category: "illustration",
    title: "Botanical Study Prints",
    description: "Hand-drawn ink and watercolor studies",
    href: "#",
  },
  {
    id: "illustration-3",
    category: "illustration",
    title: "Character Mood Boards",
    description: "Concept art explorations for animation",
    href: "#",
  },
  {
    id: "uiux-1",
    category: "uiux",
    title: "SaaS Dashboard UX",
    description: "Analytics platform with modular components",
    href: "#",
  },
  {
    id: "uiux-2",
    category: "uiux",
    title: "E-commerce Mobile App",
    description: "Responsive flows focused on conversion",
    href: "#",
  },
  {
    id: "uiux-3",
    category: "uiux",
    title: "Onboarding Experience",
    description: "Micro-interactions for a productivity tool",
    href: "#",
  },
];

export default function Home() {
  const currentYear = new Date().getFullYear();
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <section
        id="hero"
        className="flex min-h-screen flex-col justify-between border-b border-border/60 bg-background"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 py-16">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex size-20 items-center justify-center">
                {iconFailed ? (
                  <span className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">
                    LH
                  </span>
                ) : (
                  <Image
                    src={iconSrc}
                    alt="Leonie Hawkey monogram"
                    fill
                    sizes="80px"
                    className="object-contain p-3"
                    onError={() => setIconFailed(true)}
                    priority
                  />
                )}
              </div>
              <span className="text-sm font-medium uppercase tracking-[0.3em] text-foreground">
                Leonie Hawkey
              </span>
            </div>
            <nav className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              {heroNavLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Leonie Hawkey
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground">
              Partnering with teams to craft brand-defining identities, intuitive digital products, and artistry-driven narratives.
            </p>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4 text-xs font-medium uppercase tracking-[0.4em] text-muted-foreground">
            {subNavLinks.map((item) => (
              <Link key={item.label} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="px-6 py-24">
        <Tabs defaultValue="graphicdesign" className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <TabsList className="bg-muted/40 mx-auto w-full max-w-md rounded-full p-1">
            {galleryTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="rounded-full px-4 py-2 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {galleryTabs.map((tab) => {
            const items = galleryItems.filter((item) => item.category === tab.value);

            return (
              <TabsContent
                key={tab.value}
                value={tab.value}
                id={`gallery-${tab.value}`}
                className="mt-0"
              >
                {items.length ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((project) => (
                      <Card
                        key={project.id}
                        className="h-full overflow-hidden border-none bg-transparent shadow-none"
                      >
                        <div className="flex h-full flex-col gap-4">
                          <Link
                            href={project.href}
                            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border/60 bg-muted"
                          >
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted-foreground/20 via-transparent to-muted-foreground/10 transition-transform duration-500 group-hover:scale-105" />
                            <span className="absolute bottom-4 left-4 text-xs font-medium uppercase tracking-[0.3em] text-background/80">
                              View Project
                            </span>
                          </Link>
                          <CardContent className="px-0">
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                              {tab.label}
                            </p>
                            <h3 className="mt-2 text-xl font-semibold leading-tight text-foreground">
                              {project.title}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                              {project.description}
                            </p>
                          </CardContent>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-border/60 bg-muted/20 p-12 text-center text-sm text-muted-foreground">
                    Projects for {tab.label} will appear here soon.
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </section>

      <section id="about" className="px-6 py-16">
        <div className="mx-auto w-full max-w-4xl">
          <Card className="border-border/60">
            <CardHeader>
              <CardTitle>About</CardTitle>
              <CardDescription>Designer, illustrator, and creative technologist.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                {`Leonie's career as a designer began with her degree in Game Design, which provided her with a solid foundation in game development, storytelling, and user engagement. She went on to work as a graphic designer, honing her skills in branding, marketing materials, and print design.

With a natural inclination towards the digital world, Leonie transitioned into UI/UX design, where she excelled at designing user-friendly interfaces that drive engagement and satisfaction. Her expertise in user research, prototyping, and testing has helped her to create designs that not only look visually appealing but are also highly functional and intuitive.

Throughout her career, Leonie has worked with a diverse range of clients. Her experience has given her the ability to understand and cater to the specific needs and preferences of each client, while always keeping the end user in mind.`}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer id="contact" className="mt-auto px-6 py-8">
        <Separator className="mx-auto mb-4 w-full max-w-6xl" />
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
          <span>Leonie Hawkey</span>
          <span>© {currentYear} Leonie Hawkey. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
