"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations("Header");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const navLinks = [
    { name: t("home"), href: `/${locale}#home` },
    { name: t("about"), href: `/${locale}#about` },
    { name: t("projects"), href: `/${locale}#projects` },
    { name: t("testimonials"), href: `/${locale}#testimonials` },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 md:py-4">
          {/* Logo */}
          <a href={`/${locale}`} className="shrink-0" aria-label="link to home">
            <Image
              src="/mlogo.webp"
              width={45}
              height={45}
              loading="eager"
              alt="Logo"
              className="hover:opacity-80 transition-opacity md:w-12.5 md:h-12.5 w-10 h-10"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className={`flex flex-row gap-6 lg:gap-8 text-lg lg:text-xl`}>
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium"
                    aria-label="link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`/${locale}#contact`} aria-label="go to contact">
              <button
                className="bg-primary text-white px-5 py-2.5 lg:px-6 lg:py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.3)] text-sm lg:text-base font-semibold whitespace-nowrap"
                aria-label="go to contact"
              >
                {t("hireMe")}
              </button>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 z-50"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-18.25 bg-background/95 backdrop-blur-lg border-b border-border transition-all duration-300 transform ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container mx-auto px-4 py-6">
          <ul className="flex flex-col gap-4 text-center">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="link"
                  className="block py-3 text-lg font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 font-semibold"
                aria-label="close/open Header"
              >
                {t("hireMe")}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
