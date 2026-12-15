import { Meta, Title } from "@solidjs/meta";
import { createEffect, createSignal } from "solid-js";
import Navbar from "~/components/Navbar";
import Header from "~/components/Header";
import About from "~/components/About";
import Services from "~/components/Services";
import Work from "~/components/Work";
import Contact from "~/components/Contact";
import Footer from "~/components/Footer";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = createSignal<boolean>(false);

  const updateDarkMode = (next: boolean | ((prev: boolean) => boolean)): void => {
    const current = isDarkMode();
    const resolved: boolean =
      typeof next === "function" ? (next as (prev: boolean) => boolean)(current) : next;

    setIsDarkMode(() => resolved);

    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", resolved);
      localStorage.theme = resolved ? "dark" : "";
    }
  };

  createEffect(
    () => typeof window !== "undefined",
    (isClient) => {
      if (!isClient) return;
      const prefersDark =
        localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      updateDarkMode(prefersDark);
    }
  );

  return (
    <>
      <Title>ndanyikevin | portfolio</Title>
      <Meta name="description" content="portfolio website for ndanyikevin" />

      <Navbar isDarkMode={isDarkMode()} setIsDarkMode={updateDarkMode} />
      <Header />
      <About isDarkMode={isDarkMode()} />
      <Services isDarkMode={isDarkMode()} />
      <Work isDarkMode={isDarkMode()} />
      <Contact />
      <Footer isDarkMode={isDarkMode()} />
    </>
  );
}