import React, { useEffect, useState } from "react";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "./ui/dropdown-menu";

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  // Tools dropdown
  const [openTools, setOpenTools] = useState(false);

  // Language dropdown
  const [openLang, setOpenLang] = useState(false);

  // Sticky
  const [isSticky, setIsSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 75);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`flex justify-between items-center p-6 max-w-7xl mx-auto w-full border-b border-transparent md:border-none z-50 transition-colors duration-300 ${
        isSticky
          ? "fixed top-5 left-5 right-5 rounded-4xl bg-white dark:bg-black shadow-lg"
          : "relative"
      }`}
    >
      <a href="#" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 dark:shadow-none">
          L
        </div>
        <span className="font-bold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
          Lecturely.ai
        </span>
      </a>

      <div className="hidden md:flex gap-8 text-slate-600 dark:text-slate-400 font-medium">
        <a
          href="#"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Home
        </a>

        {/* --- Tools --- */}

        <DropdownMenu open={openTools} onOpenChange={setOpenTools}>
          <DropdownMenuTrigger
            onMouseEnter={() => setOpenTools(true)}
            onMouseLeave={() => setOpenTools(false)}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer flex flex-row items-center gap-1"
          >
            <span>Tools</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                openTools ? "rotate-180" : "rotate-0"
              }`}
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            onMouseEnter={() => setOpenTools(true)}
            onMouseLeave={() => setOpenTools(false)}
          >
            <DropdownMenuItem className="cursor-pointer">
              Video Translator
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              Audio Translator
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              Video to Text
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              Audio to Text
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* --- Contact --- */}

        <a
          href="#contact"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Contact
        </a>
      </div>

      <div className="flex gap-10 items-center">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {isDarkMode ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </button>

        <div className="flex flex-row gap-4 items-center">
          <a className="text-slate-600 dark:text-slate-300 font-medium hover:text-indigo-600 dark:hover:text-white transition hidden sm:block cursor-pointer">
            Log in
          </a>
          <Button className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-5 py-2.5 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-white transition shadow-lg cursor-pointer">
            Get Started
          </Button>
        </div>
        <DropdownMenu open={openLang} onOpenChange={setOpenLang}>
          <DropdownMenuTrigger
            onMouseEnter={() => setOpenLang(true)}
            onMouseLeave={() => setOpenLang(false)}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer flex flex-row items-center gap-1"
          >
            <span>Lang</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                openLang ? "rotate-180" : "rotate-0"
              }`}
            />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            onMouseEnter={() => setOpenLang(true)}
            onMouseLeave={() => setOpenLang(false)}
          >
            <DropdownMenuItem className="cursor-pointer">EN</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">JA</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">HI</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">TA</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};
