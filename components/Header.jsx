"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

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
          <Link href={`/${locale}`} className="flex-shrink-0">
            <Image
              src="/mlogo.webp"
              width={45}
              height={45}
              loading="eager"
              alt="Logo"
              className="hover:opacity-80 transition-opacity md:w-[50px] md:h-[50px] w-[40px] h-[40px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className={`flex flex-row gap-6 lg:gap-8 text-lg lg:text-xl`}>
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button className="bg-primary text-white px-5 py-2.5 lg:px-6 lg:py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.3)] text-sm lg:text-base font-semibold whitespace-nowrap">
              {t("hireMe")}
            </button>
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
        className={`md:hidden fixed inset-x-0 top-[73px] bg-background/95 backdrop-blur-lg border-b border-border transition-all duration-300 transform ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container mx-auto px-4 py-6">
          <ul className="flex flex-col gap-4 text-center">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3 text-lg font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 font-semibold"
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
