"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Figma Asset URLs ─────────────────────────────────────────────────────────
const ASSETS = {
  heroBg:
    "https://www.figma.com/api/mcp/asset/d9dae98d-6724-4326-a9be-d62e126419d0",
  logo: "https://www.figma.com/api/mcp/asset/720404fb-7ee6-4292-afae-3aa525839f55",
  logoFooter:
    "https://www.figma.com/api/mcp/asset/c428f750-65fa-4dd0-b6b1-dd6641007bbc",
  japx3d:
    "https://www.figma.com/api/mcp/asset/9b526e83-b408-43d0-8a1b-b4e7e58320f1",
  japx3dSmall:
    "https://www.figma.com/api/mcp/asset/720404fb-7ee6-4292-afae-3aa525839f55",
  searchIcon:
    "https://www.figma.com/api/mcp/asset/90fab392-5fd6-4205-b945-0b6af528e5c2",
  getQuoteArrow:
    "https://www.figma.com/api/mcp/asset/f72fd279-e82f-4c99-9399-27fa75192826",
  // Car images
  car1: "https://www.figma.com/api/mcp/asset/ac769de5-5170-44e2-b552-004bbfb3292c",
  car2: "https://www.figma.com/api/mcp/asset/f07af07b-17d3-431c-8bd4-da66c48f39ad",
  car3: "https://www.figma.com/api/mcp/asset/ae9711ad-8787-4a4a-a85f-903ae43da694",
  car4: "https://www.figma.com/api/mcp/asset/1475c741-906e-4f61-a6fc-e30e468f8887",
  // Finance cards
  finance1:
    "https://www.figma.com/api/mcp/asset/2a293739-d34c-40d8-997a-ce0f9df06c7c",
  finance2:
    "https://www.figma.com/api/mcp/asset/5162c526-06a7-4726-be5e-28ac0b4185fb",
  // Gallery photos
  gallery1:
    "https://www.figma.com/api/mcp/asset/a69d5afe-8169-46f5-a1af-e291c6baaeee",
  gallery2:
    "https://www.figma.com/api/mcp/asset/0678ec31-23c3-4a77-aadd-f8683adbb50c",
  gallery3:
    "https://www.figma.com/api/mcp/asset/db3eb6a1-dfbe-41e8-9ba2-ad1fc2348c5e",
  gallery4:
    "https://www.figma.com/api/mcp/asset/2df1ed4a-2986-47bd-aa92-cfaf385161cc",
  gallery5:
    "https://www.figma.com/api/mcp/asset/846afc36-16c3-419d-825f-54d874fd3e55",
  // Testimonial avatar
  avatar:
    "https://www.figma.com/api/mcp/asset/7b53bb42-654f-47f0-a8d8-3a1755d2c886",
  // Trust badge icons
  moneyBack:
    "https://www.figma.com/api/mcp/asset/df3d9258-4390-4e87-b993-2cf3131a4659",
  certified:
    "https://www.figma.com/api/mcp/asset/71e8d477-30d3-42fc-b6fa-260f504d3b0b",
  warranty:
    "https://www.figma.com/api/mcp/asset/df3d9258-4390-4e87-b993-2cf3131a4659",
  // Social icons
  facebook:
    "https://www.figma.com/api/mcp/asset/62f80d39-0566-49fd-b25b-fcc70940d458",
  twitter:
    "https://www.figma.com/api/mcp/asset/70db0e24-b165-44f3-8025-df79a41e0923",
  linkedin:
    "https://www.figma.com/api/mcp/asset/69ebf429-1bf3-4fc8-9aa4-c2f7503d6813",
  worldIcon:
    "https://www.figma.com/api/mcp/asset/611ff4a1-af34-44ce-a13b-b1dbe6d92fec",
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface CarCardProps {
  image: string;
  name: string;
  price: string;
  km: string;
  transmission: string;
}

interface TestimonialProps {
  quote: string;
  name: string;
}

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  isFirst?: boolean;
}

// ─── Components ───────────────────────────────────────────────────────────────

function CarCard({ image, name, price, km, transmission }: CarCardProps) {
  return (
    <div className="bg-white rounded-[15px] overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 w-[274px] flex-shrink-0">
      <div className="h-[135px] overflow-hidden rounded-t-[15px] bg-gray-100">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 pt-3">
        <p className="font-['DM_Sans'] text-black text-[20px] font-normal leading-snug mb-2 line-clamp-2">
          {name}
        </p>
        <div className="flex items-center gap-2 text-[12px] text-black font-['DM_Sans'] mb-3">
          <span>{km}</span>
          <span className="w-1 h-1 rounded-full bg-black inline-block" />
          <span>{transmission}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-['DM_Sans'] font-bold text-[16px] text-black">
            {price}
          </p>
          <button className="bg-[#de0c0d] text-white text-[12px] font-['DM_Sans'] font-semibold px-3 py-1.5 rounded-[10px] flex items-center gap-1.5 hover:bg-red-700 transition-colors">
            View Details
            <span className="w-4 h-4 bg-white rounded-[6px] flex items-center justify-center">
              <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                <path
                  d="M1 5L5 1M5 1H1M5 1V5"
                  stroke="#de0c0d"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Testimonial({ quote, name }: TestimonialProps) {
  return (
    <div className="bg-white rounded-[15px] p-6 w-[349px] flex-shrink-0">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-[55px] h-[55px] bg-[#e4e4e4] rounded-[15px] flex items-center justify-center overflow-hidden">
          <img src={ASSETS.avatar} alt="User" className="w-9 h-9" />
        </div>
        <div>
          <p className="font-['DM_Sans'] font-medium text-[16px] text-black">
            {name}
          </p>
          <div className="flex gap-0.5 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="#de0c0d"
              >
                <path d="M6 1L7.5 4.5H11L8.2 6.7L9.3 10.5L6 8.3L2.7 10.5L3.8 6.7L1 4.5H4.5L6 1Z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <div className="w-[15px] h-[2px] bg-black mb-3" />
      <p className="font-['DM_Sans'] font-medium text-[#3c3c3c] text-[16px] leading-relaxed">
        {quote}
      </p>
    </div>
  );
}

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
  isFirst,
}: FAQItemProps) {
  return (
    <div
      className={`bg-white rounded-[15px] overflow-hidden ${isFirst ? "border-2 border-[#de0c0d]" : ""}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-8 py-6 text-left"
      >
        <span className="font-['Montserrat'] font-extrabold text-[24px] text-black leading-[55px]">
          {question}
        </span>
        <div
          className={`w-10 h-10 rounded-[15px] flex items-center justify-center flex-shrink-0 border-2 transition-colors ${isOpen ? "bg-[#de0c0d] border-[#de0c0d]" : "bg-white border-black"}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d={isOpen ? "M4 8h8" : "M8 4v8M4 8h8"}
              stroke={isOpen ? "white" : "black"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>
      {isOpen && (
        <div className="px-8 pb-6">
          <p className="font-['DM_Sans'] text-[16px] text-black leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const cars: CarCardProps[] = [
    {
      image: ASSETS.car1,
      name: "2021 Toyota RAV4 XSE AWD Hybrid",
      price: "$48,990",
      km: "63,671 km",
      transmission: "Automatic",
    },
    {
      image: ASSETS.car2,
      name: "2022 Subaru Outback AWD Sport",
      price: "$42,100",
      km: "34,111 km",
      transmission: "Automatic",
    },
    {
      image: ASSETS.car3,
      name: "2019 Toyota HiAce LWB Van",
      price: "$38,500",
      km: "89,400 km",
      transmission: "Automatic",
    },
    {
      image: ASSETS.car4,
      name: "2023 Nissan Patrol Ti-L 4WD",
      price: "$95,000",
      km: "12,000 km",
      transmission: "Automatic",
    },
  ];

  const faqs = [
    {
      question: "How do I book a test drive?",
      answer:
        "You can book a test drive directly through our website by clicking on any listing and selecting 'Get Started', or by calling us at 02 9756 0203. We offer flexible scheduling including weekends.",
    },
    {
      question: "Are all cars inspected before listing?",
      answer:
        "Yes, every vehicle on JAPEX Motors goes through a comprehensive multi-point inspection by our certified technicians before being listed for sale.",
    },
    {
      question: "Do you offer financing options?",
      answer:
        "Absolutely. We work with multiple lenders to offer competitive financing options. Use our finance calculator on any listing page to get an estimate.",
    },
  ];

  const budgetFilters = [
    "Under $20K",
    "$20K - $40K",
    "$40K - $60K",
    "Over $60K",
  ];
  const bodyTypes = [
    "People Mover/Wagon",
    "Campervan/Vans",
    "Sedan",
    "Prestige",
  ];

  return (
    <div className="bg-white font-['DM_Sans'] overflow-x-hidden">
      {/* ── Google Fonts ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800&family=DM+Sans:wght@400;500;600;700&family=Bricolage+Grotesque:wght@400;600;700&family=Days+One&display=swap');
      ` }} />

      {/* ════════════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════════════ */}
      <header className="bg-[#161616] h-[97px] flex items-center px-[120px] sticky top-0 z-50">
        <div className="flex items-center justify-between w-full max-w-[1440px] mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={ASSETS.logo}
              alt="JAPEX Motors"
              className="h-[60px] w-[99px] object-contain"
            />
          </div>

          {/* Nav Links */}
          <nav className="flex items-center gap-8">
            {[
              "Find a Car",
              "About",
              "Contact",
              "Finance",
              "Service & Parts",
            ].map((item) => (
              <Link
                key={item}
                href={
                  item === "Find a Car"
                    ? "/cars"
                    : `/${item.toLowerCase().replace(/\s+/g, "-").replace("&", "and")}`
                }
                className="font-['DM_Sans'] font-medium text-[16px] text-white hover:text-[#de0c0d] transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Phone CTA */}
          <a
            href="tel:0297560203"
            className="bg-[#de0c0d] text-white font-['DM_Sans'] font-bold text-[16px] px-4 py-2 rounded-[10px] hover:bg-red-700 transition-colors"
          >
            02 9756 0203
          </a>
        </div>
      </header>

      {/* ════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════ */}
      <section className="relative h-[625px] overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <img
            src={ASSETS.heroBg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(101.3deg, #161616 24.8%, rgba(0,0,0,0) 47.7%)",
            }}
          />
        </div>

        {/* Small JAPX 3D logo floating top-left */}
        <div className="absolute top-[-20px] left-[106px] w-[162px] h-[162px] opacity-80 pointer-events-none z-10">
          <img
            src={ASSETS.japx3dSmall}
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 pl-[119px] pt-[76px] max-w-[780px]">
          <h1 className="font-['Days_One'] text-[68px] text-white leading-[80px] font-normal mb-6">
            Buy and sell cars with confidence and ease.
          </h1>
          <p className="font-['DM_Sans'] font-medium text-[#dedede] text-[20px] leading-relaxed mb-8">
            Fair. Simple. Trusted.
            <br />
            The way car ownership should be.
          </p>
          <button className="bg-[#de0c0d] text-white font-['Montserrat'] font-extrabold text-[20px] px-6 py-3 rounded-[10px] flex items-center gap-4 hover:bg-red-700 transition-colors">
            Get a quote
            <img
              src={ASSETS.getQuoteArrow}
              alt=""
              className="w-[27px] h-[27px]"
            />
          </button>
        </div>

        {/* Search bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[965px]">
          <div className="bg-white rounded-[15px] shadow-[0_4px_15px_rgba(0,0,0,0.25)] h-[117px] flex items-center px-6 gap-4">
            {/* Search input */}
            <div className="flex-1 bg-[#e7e6e8] h-[71px] rounded-[15px] flex items-center px-5 gap-3">
              <div className="w-[42px] h-[42px] bg-black rounded-[15px] flex items-center justify-center flex-shrink-0">
                <img
                  src={ASSETS.searchIcon}
                  alt="Search"
                  className="w-[22px] h-[22px]"
                />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vehicles..."
                className="bg-transparent font-['Bricolage_Grotesque'] text-[#afafaf] text-[20px] outline-none flex-1"
              />
            </div>

            {/* OR divider */}
            <span className="font-['Bricolage_Grotesque'] text-[#848484] text-[16px] flex-shrink-0">
              OR
            </span>

            {/* Browse all CTA */}
            <Link
              href="/cars"
              className="bg-[#de0c0d] h-[71px] rounded-[15px] px-6 flex items-center justify-center w-[426px] hover:bg-red-700 transition-colors"
            >
              <span className="font-['Montserrat'] font-extrabold text-[20px] text-white">
                Browse all cars
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges strip */}
      <section className="bg-white py-4 border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <div className="flex items-center justify-end gap-6">
            {[
              {
                icon: ASSETS.moneyBack,
                title: "Money-Back Guarantee",
                sub: "Experience ownership before you commit.",
              },
              {
                icon: ASSETS.certified,
                title: "Expert Certified",
                sub: "Precision-tested, quality guaranteed.",
              },
              {
                icon: ASSETS.warranty,
                title: "5-Year Warranty",
                sub: "Assurance that lasts the distance.",
              },
            ].map((badge) => (
              <div
                key={badge.title}
                className="flex items-center gap-3 bg-white rounded-[15px] px-4 py-3 shadow-sm border border-gray-100"
              >
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <img src={badge.icon} alt="" className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-['Days_One'] text-[14px] text-black">
                    {badge.title}
                  </p>
                  <p className="font-['DM_Sans'] text-[11px] text-gray-500">
                    {badge.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          LATEST ARRIVALS
      ════════════════════════════════════════════════ */}
      <section className="bg-[#efeded] py-12">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <h2 className="font-['Montserrat'] font-extrabold text-[48px] text-black text-center leading-[55px] mb-2">
            Explore our latest arrivals
          </h2>
          <p className="font-['Bricolage_Grotesque'] text-[20px] text-black text-center mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed?
          </p>

          {/* Body type filter pills */}
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            {bodyTypes.map((type) => (
              <Link
                key={type}
                href={`/cars?body_type=${encodeURIComponent(type)}`}
                className="bg-[#de0c0d] text-white font-['DM_Sans'] font-semibold text-[20px] px-6 py-3 rounded-[15px] flex items-center gap-3 hover:bg-red-700 transition-colors"
              >
                <span className="w-[35px] h-[35px] bg-white rounded-[15px] flex-shrink-0" />
                {type}
              </Link>
            ))}
          </div>

          {/* Car cards row */}
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {cars.map((car, i) => (
                <CarCard key={i} {...car} />
              ))}
            </div>

            {/* Prev/Next arrows */}
            <div className="flex gap-3 justify-end mt-6">
              <button className="w-[43px] h-[43px] bg-white border border-black rounded-[15px] flex items-center justify-center hover:bg-gray-50">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M9 2L4 7L9 12"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button className="w-[43px] h-[43px] bg-white border border-black rounded-[15px] flex items-center justify-center hover:bg-gray-50">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M5 2L10 7L5 12"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FINANCE & PARTS CARDS
      ════════════════════════════════════════════════ */}
      <section className="py-12 px-[120px] max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 gap-6">
          {/* Finance card */}
          <div className="relative h-[355px] rounded-[15px] overflow-hidden">
            <img
              src={ASSETS.finance1}
              alt="Car Finance"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
            <div className="absolute top-6 left-6 w-[31px] h-[31px] bg-white rounded-[10px] flex items-center justify-center">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path
                  d="M1 7L7 1M7 1H1M7 1V7"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="font-['Montserrat'] font-extrabold text-[20px] text-white mb-2 w-[206px]">
                Your Trusted Source for Quality Car Parts & Global Export
                Services
              </h3>
              <p className="font-['Bricolage_Grotesque'] font-semibold text-[#dedede] text-[15px] w-[200px]">
                Lorem ipsum dolor sit amet, consectetur sed?
              </p>
            </div>
          </div>

          {/* Parts card */}
          <div className="relative h-[355px] rounded-[15px] overflow-hidden">
            <img
              src={ASSETS.finance2}
              alt="Car Finance Team"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-transparent" />
            <div className="absolute top-6 right-6 w-[31px] h-[31px] bg-white rounded-[10px] flex items-center justify-center">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path
                  d="M1 7L7 1M7 1H1M7 1V7"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="absolute bottom-6 right-6 text-right">
              <h3 className="font-['Montserrat'] font-extrabold text-[20px] text-white mb-2 w-[206px] ml-auto">
                Car Finance Made Simple with Our Expert Team
              </h3>
              <p className="font-['Bricolage_Grotesque'] font-semibold text-[#dedede] text-[15px] w-[200px] ml-auto">
                Lorem ipsum dolor sit amet, consectetur sed?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          WHY WE STAND OUT
      ════════════════════════════════════════════════ */}
      <section className="bg-black py-16">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <div className="relative flex items-stretch gap-0">
            {/* Left side - heading with red border */}
            <div className="relative w-[787px] flex-shrink-0">
              {/* Red border frame */}
              <div className="absolute left-[282px] top-0 bottom-0 w-[282px] border-[9px] border-[#de0c0d] rounded-[23px]" />
              {/* JAPX 3D car image */}
              <div className="absolute bottom-0 left-0 w-[570px] h-[396px]">
                <img
                  src={ASSETS.japx3d}
                  alt="JAPX Car"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
              {/* Heading text */}
              <div className="relative z-10 pt-16 pl-[164px]">
                <h2 className="font-['Montserrat'] font-extrabold text-white text-[56px] leading-[62px]">
                  Why we
                </h2>
              </div>
              <h2 className="relative z-10 font-['Montserrat'] font-extrabold text-[#de0c0d] text-[78px] leading-[62px] mt-2">
                Stand Out?
              </h2>
              <p className="relative z-10 font-['Bricolage_Grotesque'] text-white text-[18px] leading-relaxed mt-6 text-right w-[400px] ml-auto">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                sed porta lacus.
              </p>
            </div>

            {/* Right side - feature list */}
            <div className="flex-1 space-y-10 pl-16 pt-4">
              {[
                {
                  title: "Transparent Pricing",
                  desc: "No hidden fees. The price you see is the price you pay, with complete breakdown available upfront.",
                },
                {
                  title: "Expert Inspection",
                  desc: "Every vehicle passes our rigorous multi-point inspection before listing. Quality is our promise.",
                },
                {
                  title: "Nationwide Delivery",
                  desc: "We deliver to your door anywhere in Australia. Free delivery available on selected vehicles.",
                },
                {
                  title: "Finance Made Simple",
                  desc: "Fast approvals, competitive rates, and paperless process so you drive away sooner.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-5">
                  <div className="w-[35px] h-[35px] bg-[#de0c0d] rounded-[5px] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-['Montserrat'] font-extrabold text-white text-[30px] leading-[67px]">
                      {item.title}
                    </h3>
                    <p className="font-['Bricolage_Grotesque'] text-white text-[17px] leading-relaxed w-[374px]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          BUDGET SECTION
      ════════════════════════════════════════════════ */}
      <section className="bg-[#efeded] py-14">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <h2 className="font-['Montserrat'] font-extrabold text-[48px] text-black text-center leading-[55px] mb-2">
            Tailored to Your Budget, Without Compromise
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-[2px] bg-black" />
            <p className="font-['Bricolage_Grotesque'] text-[20px] text-black">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed?
            </p>
          </div>

          {/* Budget pills */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {budgetFilters.map((filter) => (
              <Link
                key={filter}
                href={`/cars?budget=${encodeURIComponent(filter)}`}
                className="bg-[#de0c0d] text-white font-['DM_Sans'] font-semibold text-[20px] px-5 py-3 rounded-[15px] flex items-center gap-3 hover:bg-red-700 transition-colors"
              >
                <span className="w-[35px] h-[35px] bg-white rounded-[15px] flex-shrink-0" />
                {filter}
              </Link>
            ))}
          </div>

          {/* Car cards */}
          <div className="relative">
            <div className="flex gap-4 justify-center">
              {cars.map((car, i) => (
                <CarCard key={i} {...car} />
              ))}
            </div>

            {/* Prev/Next */}
            <div className="flex gap-3 justify-end mt-6">
              <button className="w-[43px] h-[43px] bg-white border border-black rounded-[15px] flex items-center justify-center hover:bg-gray-50">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M9 2L4 7L9 12"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button className="w-[43px] h-[43px] bg-white border border-black rounded-[15px] flex items-center justify-center hover:bg-gray-50">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M5 2L10 7L5 12"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Browse all CTA */}
          <div className="flex justify-center mt-8">
            <Link
              href="/cars"
              className="bg-[#de0c0d] text-white font-['DM_Sans'] font-semibold text-[16px] px-6 py-3 rounded-[10px] flex items-center gap-3 hover:bg-red-700 transition-colors"
            >
              Browse all cars
              <span className="w-[26px] h-[26px] bg-white rounded-[10px] flex items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path
                    d="M1 10L10 1M10 1H1M10 1V10"
                    stroke="#de0c0d"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          STATS + GALLERY
      ════════════════════════════════════════════════ */}
      <section className="relative">
        {/* Gallery grid */}
        <div className="grid grid-cols-[232px_232px_636px] grid-rows-[325px_325px] gap-3 px-[128px] py-8">
          <div className="relative rounded-[15px] overflow-hidden row-span-1">
            <img
              src={ASSETS.gallery1}
              alt=""
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-[15px]"
              style={{
                background:
                  "linear-gradient(187deg, rgba(22,22,22,0.7) 24.8%, transparent 47.7%)",
              }}
            />
            {/* Stats overlay */}
            <div className="absolute top-12 left-4">
              <p className="font-['Montserrat'] font-extrabold text-white text-[40px] leading-none">
                500+
              </p>
              <p className="font-['DM_Sans'] text-white text-[24px]">
                Cars Available
              </p>
            </div>
          </div>
          <div className="relative rounded-[15px] overflow-hidden row-span-1">
            <img
              src={ASSETS.gallery2}
              alt=""
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-[15px]"
              style={{
                background:
                  "linear-gradient(187deg, rgba(22,22,22,0.7) 24.8%, transparent 47.7%)",
              }}
            />
            <div className="absolute top-6 left-4">
              <p className="font-['Montserrat'] font-extrabold text-white text-[40px] leading-none">
                5000+
              </p>
              <p className="font-['DM_Sans'] text-white text-[24px] w-[188px]">
                Customer satisfaction
              </p>
              <div className="mt-4 flex items-center gap-1">
                <div className="w-[31px] h-[31px] bg-white/25 rounded-[10px] flex items-center justify-center">
                  <img src={ASSETS.worldIcon} alt="" className="w-5 h-5" />
                </div>
              </div>
              <p className="font-['Montserrat'] font-extrabold text-white text-[28px] mt-2 w-[188px] leading-snug">
                Explore more to get your comfort zone
              </p>
            </div>
          </div>
          <div className="relative rounded-[15px] overflow-hidden row-span-2 col-start-3 row-start-1">
            <img
              src={ASSETS.gallery4}
              alt=""
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-[15px]"
              style={{
                background:
                  "linear-gradient(97deg, rgba(22,22,22,0.7) 24.8%, transparent 47.7%)",
              }}
            />
            <div className="absolute top-[204px] left-8">
              <p className="font-['Montserrat'] font-extrabold text-white text-[40px] leading-none">
                Not just keys to a car—
              </p>
              <p className="font-['DM_Sans'] text-white text-[28px] leading-relaxed mt-4 w-[402px]">
                but the keys to experiences you'll never forget.
              </p>
            </div>
          </div>
          <div className="relative rounded-[15px] overflow-hidden row-start-2 col-start-1">
            <img
              src={ASSETS.gallery3}
              alt=""
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-[15px]"
              style={{
                background:
                  "linear-gradient(187deg, rgba(22,22,22,0.7) 24.8%, transparent 47.7%)",
              }}
            />
            <div className="absolute bottom-6 left-4">
              <p className="font-['DM_Sans'] text-white text-[24px] leading-none">
                Over
              </p>
              <p className="font-['Montserrat'] font-extrabold text-white text-[40px] leading-none">
                10,000+
              </p>
              <p className="font-['DM_Sans'] text-white text-[24px]">
                Cars Sold
              </p>
            </div>
          </div>
          <div className="relative rounded-[15px] overflow-hidden row-start-2 col-start-2">
            <img
              src={ASSETS.gallery5}
              alt=""
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 rounded-[15px]"
              style={{
                background:
                  "linear-gradient(187deg, rgba(22,22,22,0.7) 24.8%, transparent 47.7%)",
              }}
            />
          </div>
        </div>

        {/* Browse all cars button below gallery */}
        <div className="flex justify-start px-[128px] mt-2 mb-8">
          <div className="flex items-center gap-2">
            <Link
              href="/cars"
              className="font-['DM_Sans'] text-[16px] text-black"
            >
              Browse all cars
            </Link>
            <div className="w-[196px] h-[41px] bg-white rounded-[10px] flex items-center px-4 gap-2">
              <span className="font-['DM_Sans'] text-[16px] text-black">
                Browse all cars
              </span>
              <div className="w-[30px] h-[30px] bg-[#de0c0d] rounded-[10px] flex items-center justify-center ml-auto">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path
                    d="M1 9L9 1M9 1H1M9 1V9"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════════ */}
      <section className="bg-black py-14">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <h2 className="font-['Montserrat'] font-extrabold text-[48px] text-white text-center leading-normal mb-2">
            See What Our Customers Have to Say
          </h2>
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-12 h-[2px] bg-white" />
            <p className="font-['Bricolage_Grotesque'] text-[20px] text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed?
            </p>
          </div>

          <div className="flex gap-6 justify-center">
            {[
              {
                quote:
                  '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."',
                name: "Zoheb Ahmed",
              },
              {
                quote:
                  '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."',
                name: "Sarah Mitchell",
              },
              {
                quote:
                  '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."',
                name: "James Tanaka",
              },
            ].map((t, i) => (
              <Testimonial key={i} {...t} />
            ))}
          </div>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button className="w-[43px] h-[43px] border border-white rounded-full flex items-center justify-center hover:bg-white/10">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M9 2L4 7L9 12"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <div className="flex gap-2">
              <div className="w-[9px] h-[9px] rounded-full bg-white" />
              <div className="w-[9px] h-[9px] rounded-full bg-[#666]" />
              <div className="w-[9px] h-[9px] rounded-full bg-[#666]" />
            </div>
            <button className="w-[43px] h-[43px] border border-white rounded-full flex items-center justify-center hover:bg-white/10">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M5 2L10 7L5 12"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FAQ
      ════════════════════════════════════════════════ */}
      <section className="bg-[#efeded] py-14">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <h2 className="font-['Montserrat'] font-extrabold text-[48px] text-black text-center leading-[55px] mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === i}
                onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
                isFirst={i === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════════════ */}
      <section className="bg-black py-16">
        <div className="max-w-[1440px] mx-auto px-[120px] flex items-center justify-between">
          <div>
            <h2 className="font-['Montserrat'] font-extrabold text-[48px] text-white leading-[55px] mb-4">
              Let's Find Your Perfect Car
            </h2>
            <p className="font-['DM_Sans'] text-[#dedede] text-[24px] leading-relaxed w-[767px]">
              Start your journey with our trusted car experts and discover the
              vehicle that truly fits your lifestyle.
            </p>
          </div>
          <Link
            href="/cars"
            className="bg-[#de0c0d] text-white font-['Montserrat'] font-extrabold text-[20px] px-8 py-5 rounded-[15px] flex items-center gap-4 hover:bg-red-700 transition-colors flex-shrink-0 w-[304px] justify-center"
          >
            Browse all cars
            <div className="w-10 h-10 bg-white rounded-[10px] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 14L14 2M14 2H2M14 2V14"
                  stroke="#de0c0d"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════ */}
      <footer className="bg-white pt-12">
        <div className="max-w-[1440px] mx-auto px-[120px]">
          <div className="grid grid-cols-[auto_1fr_1fr_1fr] gap-16 mb-12">
            {/* Logo + socials */}
            <div>
              <img
                src={ASSETS.logoFooter}
                alt="JAPEX"
                className="w-[170px] h-[103px] object-contain mb-6"
              />
              <div className="flex gap-3">
                {[
                  { icon: ASSETS.facebook, label: "Facebook" },
                  { icon: ASSETS.twitter, label: "Twitter" },
                  { icon: ASSETS.linkedin, label: "LinkedIn" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-[64px] h-[64px] bg-[#f5f5f5] rounded-[15px] flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <img
                      src={s.icon}
                      alt={s.label}
                      className="w-12 h-12 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-['Montserrat'] font-extrabold text-[20px] text-black mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  "Browse Cars",
                  "About Us",
                  "Contact",
                  "Finance",
                  "Service & Parts",
                ].map((l) => (
                  <li key={l}>
                    <Link
                      href="/"
                      className="font-['DM_Sans'] text-[16px] text-black hover:text-[#de0c0d] transition-colors"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div>
              <h4 className="font-['Montserrat'] font-extrabold text-[20px] text-black mb-6">
                Explore
              </h4>
              <ul className="space-y-3">
                {[
                  "How It Works",
                  "Car Finance",
                  "Trade In",
                  "Warranty",
                  "Reviews",
                ].map((l) => (
                  <li key={l}>
                    <Link
                      href="/"
                      className="font-['DM_Sans'] text-[16px] text-black hover:text-[#de0c0d] transition-colors"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Car Types */}
            <div>
              <h4 className="font-['Montserrat'] font-extrabold text-[20px] text-black mb-6">
                Car Types
              </h4>
              <ul className="space-y-3">
                {[
                  "SUV",
                  "Sedan",
                  "Hatchback",
                  "Ute",
                  "Van",
                  "People Mover",
                ].map((l) => (
                  <li key={l}>
                    <Link
                      href={`/cars?body_type=${l}`}
                      className="font-['DM_Sans'] text-[16px] text-black hover:text-[#de0c0d] transition-colors"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t-[5px] border-[#f5f5f5] pt-6 pb-6 flex items-center justify-between">
            <p className="font-['DM_Sans'] text-[16px] text-black">
              © 2025 Nippon Imports Pvt. Ltd. | All Right Reserved
            </p>
            <div className="flex gap-8">
              <Link
                href="/terms"
                className="font-['DM_Sans'] text-[16px] text-black hover:text-[#de0c0d]"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/privacy"
                className="font-['DM_Sans'] text-[16px] text-black hover:text-[#de0c0d]"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
