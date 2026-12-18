import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Gauge,
  Box,
  CheckCircle2,
  RefreshCw,
  Scale,
  Truck,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const SCALING_TABS = [
  "All Scaling Paths",
  "Sheetfed Offset Press Upgrades",
  "Sheet Handling & Feeding",
  "Components & Mechanical Overhaul",
  "Customized Pressroom Solutions",
];

const RETROFIT_PATHWAYS = [
  {
    id: "pathway-1",
    tab: "Sheetfed Offset Press Upgrades",
    badge: "PATHWAY #01 • CORE PRINTING PRESS",
    title: "Upgrading to Precision Sheetfed Offset Machinery",
    subtitle:
      "Move from aging or lower-efficiency equipment to dependable, precision-engineered sheetfed offset printing presses.",
    bottleneck:
      "Inconsistent print registration, frequent maintenance interruptions, and slower job turnaround times.",
    upgrade:
      "National Engineering Works sheetfed offset printing machine engineered for steady performance and accurate sheet handling.",
    throughput: "Improved Output",
    payback: "Long-Term Value",
    metricLabel: "FOCUS AREA",
    metricValue: "Print Precision",
    modelRef: "CATEGORY: SHEETFED OFFSET",
    linkCode: "AB-SM250S",
  },
  {
    id: "pathway-2",
    tab: "Sheet Handling & Feeding",
    badge: "PATHWAY #02 • SHEET HANDLING",
    title: "Streamlined Sheet Feeding & Transfer",
    subtitle:
      "Improve paper feeding accuracy and sheet alignment to reduce paper waste and keep press runs smooth.",
    bottleneck:
      "Misfeeds, uneven sheet alignment, and excess paper wastage during commercial print jobs.",
    upgrade:
      "Upgraded sheet feeding and transfer mechanisms designed for smooth, consistent sheet movement across stocks.",
    throughput: "Smoother Runs",
    payback: "Less Waste",
    metricLabel: "FOCUS AREA",
    metricValue: "Sheet Alignment",
    modelRef: "CATEGORY: PRESS MACHINERY",
    linkCode: "AB-DS650",
  },
  {
    id: "pathway-3",
    tab: "Components & Mechanical Overhaul",
    badge: "PATHWAY #03 • PRESS COMPONENTS",
    title: "Genuine Component Replacement & Refurbishment",
    subtitle:
      "Restore dependable mechanical performance by replacing worn rollers, gears, cylinders, and press components.",
    bottleneck:
      "Worn rotating assemblies, mechanical vibration, and uneven impression quality over extended service.",
    upgrade:
      "Precision-machined replacement printing machine components inspected for accurate fitment and durability.",
    throughput: "Restored Stability",
    payback: "Extended Life",
    metricLabel: "FOCUS AREA",
    metricValue: "OEM Durability",
    modelRef: "CATEGORY: COMPONENTS",
    linkCode: "AB-PF24",
  },
  {
    id: "pathway-4",
    tab: "Customized Pressroom Solutions",
    badge: "PATHWAY #04 • CUSTOM ENGINEERING",
    title: "Customized Industrial Machinery Solutions",
    subtitle:
      "Tailor your pressroom layout and machinery configuration to match growing commercial and industrial printing demands.",
    bottleneck:
      "Limited floor space, mismatched workflow stations, and unique production requirements not met by standard setups.",
    upgrade:
      "Customized machinery solutions planned in direct consultation with National Engineering Works engineers.",
    throughput: "Scalable Workflow",
    payback: "Tailored Fit",
    metricLabel: "FOCUS AREA",
    metricValue: "Custom Build",
    modelRef: "CATEGORY: CUSTOM SOLUTIONS",
    linkCode: "AB-TS300",
  },
];

const RETROFIT_FAQS = [
  {
    q: "How does National Engineering Works plan machinery upgrades without disrupting our pressroom?",
    a: "We work closely with your team to understand your production schedule, workspace layout, and printing requirements. Upgrades and installations are planned carefully so transitions into improved machinery are smooth and organized.",
  },
  {
    q: "Can we upgrade specific components of our existing printing press machinery?",
    a: "Yes. We manufacture and supply printing machine components and offer practical guidance on replacing worn rollers, cylinders, gears, and mechanical assemblies to improve press stability and reliability.",
  },
  {
    q: "Do you offer customized machinery solutions for expanding printing businesses?",
    a: "Yes. Our engineering team collaborates with commercial and industrial printing businesses to discuss customized machinery configurations aligned with their workflow and production goals.",
  },
  {
    q: "What should we prepare before requesting an upgrade consultation?",
    a: "Share an overview of your current printing equipment, main print applications, available pressroom space, and the key improvements you want to achieve. Our team will walk you through practical next steps.",
  },
];

const UpgradeMachineryPage = () => {
  const { openQuoteModal } = useApp();
  const [selectedTab, setSelectedTab] = useState("All Scaling Paths");
  const [openFaq, setOpenFaq] = useState(0);

  const visiblePathways =
    selectedTab === "All Scaling Paths"
      ? RETROFIT_PATHWAYS
      : RETROFIT_PATHWAYS.filter((p) => p.tab === selectedTab);

  return (
    <div className="w-full bg-[#f8fafd]">
      {/* Top Breadcrumb */}
      <div className="bg-[#eef4fc] border-b border-slate-200/80 py-3">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 text-xs font-mono-tech text-slate-500 flex items-center gap-1.5">
          <Link to="/" className="hover:text-slate-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#334e68]">Solutions</span>
          <span>/</span>
          <span className="text-slate-900 font-bold">
            Upgrade &amp; Scale Your Production
          </span>
        </div>
      </div>

      {/* 1. DARK NAVY HERO SECTION */}
      <section className="bg-[#0d1829] text-white pt-12 pb-10 border-b border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-slate-800">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#f59e0b] uppercase tracking-widest font-semibold">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>PRINTING MACHINERY SCALABILITY • NATIONAL ENGINEERING WORKS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-[1.13]">
                Upgrade &amp; Scale Your
                <br />
                Printing{" "}
                <span className="text-[#f59e0b]">Production</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Improve pressroom productivity, upgrade aging printing machinery, and expand your manufacturing capacity with dependable sheetfed offset printing machines, precision components, and customized engineering solutions from National Engineering Works.
              </p>

              <div className="pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-sm font-mono-tech font-bold text-[#f59e0b] hover:text-amber-300 uppercase tracking-wider"
                >
                  <span>VIEW PRODUCTS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Telemetry Benchmark Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#162235] rounded-xl p-5 border border-slate-700/80 shadow-xl space-y-3.5">
                <div className="flex items-center justify-between text-[10px] font-mono-tech">
                  <span className="text-slate-300 uppercase">UPGRADE OVERVIEW</span>
                  <span className="text-[#f59e0b] font-bold uppercase">
                    NEW ENGINEERING
                  </span>
                </div>

                <div className="relative rounded-lg overflow-hidden h-44 bg-slate-900">
                  <img
                    src="/images/upgrade-telemetry.png"
                    alt="Printing Machinery Upgrade Solutions"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-[#0d1829]/90 backdrop-blur-xs px-3 py-1.5 rounded text-[10px] font-mono-tech text-slate-200 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>SHEETFED OFFSET &amp; PRESSROOM MODERNIZATION</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#0d1829] rounded-lg p-3 border border-slate-800">
                    <div className="text-[9.5px] font-mono-tech text-slate-400 uppercase">
                      FOCUS
                    </div>
                    <div className="text-lg font-mono-tech font-bold text-white mt-0.5">
                      Precision
                    </div>
                  </div>
                  <div className="bg-[#0d1829] rounded-lg p-3 border border-slate-800">
                    <div className="text-[9.5px] font-mono-tech text-[#f59e0b] uppercase">
                      RESULT
                    </div>
                    <div className="text-lg font-mono-tech font-bold text-white mt-0.5">
                      Reliability
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4 Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#f59e0b]">OFFSET</div>
              <div className="text-xs font-bold text-white mt-1">Modern Press Upgrades</div>
              <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">
                Dependable sheetfed offset printing
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">PLANNED</div>
              <div className="text-xs font-bold text-white mt-1">Smooth Transitions</div>
              <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">
                Organized installation scheduling
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#f59e0b]">
                OEM
              </div>
              <div className="text-xs font-bold text-white mt-1">Genuine Components</div>
              <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">
                Precision-machined replacement parts
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                CUSTOM
              </div>
              <div className="text-xs font-bold text-white mt-1">Tailored Solutions</div>
              <div className="text-[11px] font-mono-tech text-slate-400 mt-0.5">
                Built around your pressroom needs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TARGETED MACHINERY RETROFITS BY PROCESS STAGE */}
      <section className="py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-6">
            <h2 className="text-3xl font-extrabold text-[#0f172a]">
              Targeted Machinery Retrofits by Process Stage
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Identify your facility's current choke point to deploy modular machinery upgrades that elevate output without requiring whole-plant reconstruction.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {SCALING_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                  selectedTab === tab
                    ? "bg-[#0d1829] text-white"
                    : "bg-[#dce8f8] text-[#0f172a] hover:bg-[#c8dbf5]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 2x2 Pathway Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {visiblePathways.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl p-7 border border-slate-200 shadow-2xs flex flex-col justify-between space-y-5"
              >
                <div>
                  <span className="inline-block bg-[#dce8f8] text-[#0f172a] text-[10px] font-mono-tech font-bold px-2.5 py-1 rounded">
                    {p.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0f172a] mt-3">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {p.subtitle}
                  </p>

                  {/* Comparison Split Boxes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                    <div className="bg-[#f1f6fd] rounded-lg p-4">
                      <div className="text-[10px] font-mono-tech text-red-600 font-bold uppercase">
                        CURRENT BOTTLENECK
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                        {p.bottleneck}
                      </p>
                    </div>

                    <div className="bg-[#dce8f8] rounded-lg p-4">
                      <div className="text-[10px] font-mono-tech text-[#334e68] font-bold uppercase">
                        NEW UPGRADE SOLUTION
                      </div>
                      <p className="text-xs text-[#0f172a] font-semibold leading-relaxed mt-1.5">
                        {p.upgrade}
                      </p>
                    </div>
                  </div>

                  {/* 3 Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 bg-[#eff5fc] rounded-lg p-3.5 mt-4 text-xs">
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        THROUGHPUT
                      </div>
                      <div className="font-mono-tech font-bold text-[#0f172a] mt-0.5">
                        {p.throughput}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        PAYBACK ENVELOPE
                      </div>
                      <div className="font-mono-tech font-bold text-[#0f172a] mt-0.5">
                        {p.payback}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        {p.metricLabel}
                      </div>
                      <div className="font-mono-tech font-bold text-[#d97706] mt-0.5">
                        {p.metricValue}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10.5px] font-mono-tech text-slate-500">
                    {p.modelRef}
                  </span>
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/products/${p.linkCode}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0f172a] hover:text-[#d97706]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Specs</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openQuoteModal({
                          modelCode: p.linkCode,
                          machineryName: p.title,
                        })
                      }
                      className="bg-[#0d1829] hover:bg-slate-800 text-white font-mono-tech font-bold text-[11px] uppercase px-4 py-2 rounded transition-colors cursor-pointer"
                    >
                      ASSESS LINE &gt;
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE 4-STEP ZERO-DOWNTIME SCALING FRAMEWORK */}
      <section className="bg-[#eef4fc] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
              ENGINEERING METHODOLOGY
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
              The 4–Step Zero–Downtime Scaling Framework
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              We plan and support printing machinery upgrades around your operational schedule so your business can transition smoothly toward improved productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 01 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono-tech font-extrabold text-[#334e68]">
                    01
                  </span>
                  <Gauge className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a]">
                  Workflow &amp; Requirement Review
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Our engineering team reviews your existing pressroom setup, printing applications, and key production bottlenecks.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-[#334e68] font-bold uppercase">
                OUTPUT: UPGRADE ASSESSMENT
              </div>
            </div>

            {/* Step 02 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono-tech font-extrabold text-[#334e68]">
                    02
                  </span>
                  <Box className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a]">
                  Pressroom Layout Planning
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  We evaluate floor space, machine placement, and electrical requirements so new equipment integrates smoothly.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-[#334e68] font-bold uppercase">
                OUTPUT: LAYOUT GUIDANCE
              </div>
            </div>

            {/* Step 03 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono-tech font-extrabold text-[#334e68]">
                    03
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a]">
                  Pre–Dispatch Inspection
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Every machine and replacement component is inspected and tested at our facility before dispatch.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-[#334e68] font-bold uppercase">
                OUTPUT: QUALITY SIGN-OFF
              </div>
            </div>

            {/* Step 04 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono-tech font-extrabold text-[#d97706]">
                    04
                  </span>
                  <RefreshCw className="w-5 h-5 text-[#d97706]" />
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a]">
                  Installation &amp; Support
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Coordinated installation guidance, operator orientation, and ongoing technical assistance from our team.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-[#d97706] font-bold uppercase">
                OUTPUT: READY FOR PRODUCTION
              </div>
            </div>
          </div>

          {/* 4. UPGRADE & CONSULTATION PROGRAM */}
          <div className="mt-14 bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left 7 Cols */}
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block bg-[#dce8f8] text-[#0f172a] text-[10px] font-mono-tech font-bold px-3 py-1 rounded">
                  • PRESSROOM MODERNIZATION
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] leading-tight">
                  National Engineering Works
                  <br />
                  Upgrade &amp; Evaluation Program
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Looking to replace aging presses or expand your printing capacity? Discuss your existing equipment and production goals with our team to explore suitable sheetfed offset printing machines, replacement components, and customized machinery solutions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#0f172a]">
                      <Scale className="w-4 h-4 text-[#d97706]" />
                      <span>Honest Consultation</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Practical guidance aligned with your actual printing requirements.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#0f172a]">
                      <Truck className="w-4 h-4 text-[#d97706]" />
                      <span>Coordinated Delivery</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Protective industrial packaging and planned dispatch scheduling.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#0f172a]">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
                      <span>Ongoing Assistance</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Continued technical support and spare parts availability.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Upgrade Focus Areas */}
              <div className="lg:col-span-5">
                <div className="bg-[#0d1829] text-white rounded-xl p-6 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between text-[10.5px] font-mono-tech text-[#f59e0b] uppercase font-bold">
                    <span>UPGRADE FOCUS AREAS</span>
                    <ShieldCheck className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="space-y-2 text-xs font-mono-tech">
                    <div className="bg-[#162235] px-3.5 py-2.5 rounded flex items-center justify-between">
                      <span className="text-slate-200">Sheetfed Offset Presses</span>
                      <span className="text-[#f59e0b] font-bold">Available</span>
                    </div>
                    <div className="bg-[#162235] px-3.5 py-2.5 rounded flex items-center justify-between">
                      <span className="text-slate-200">Printing Press Machinery</span>
                      <span className="text-[#f59e0b] font-bold">Available</span>
                    </div>
                    <div className="bg-[#162235] px-3.5 py-2.5 rounded flex items-center justify-between">
                      <span className="text-slate-200">Press Components &amp; Parts</span>
                      <span className="text-[#f59e0b] font-bold">OEM Supply</span>
                    </div>
                    <div className="bg-[#162235] px-3.5 py-2.5 rounded flex items-center justify-between">
                      <span className="text-slate-200">Customized Solutions</span>
                      <span className="text-[#f59e0b] font-bold">On Enquiry</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal({
                        modelCode: "TRADE-IN",
                        machineryName: "Trade-In & Line Upgrade Assessment",
                      })
                    }
                    className="w-full h-10 bg-[#dce8f8] hover:bg-white text-[#0f172a] font-mono-tech font-bold text-xs uppercase rounded transition-colors cursor-pointer"
                  >
                    INCLUDE TRADE-IN IN AUDIT INTAKE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIAL RETROFIT & MODERNIZATION FAQ */}
      <section className="bg-[#eef4fc] py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-10">
            <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
              ENGINEERING CONSULTATION FAQ
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
              Industrial Retrofit &amp; Modernization FAQ
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Direct engineering answers regarding integration, legacy hardware compatibility, utility needs, and cutover protocols.
            </p>
          </div>

          <div className="space-y-3.5">
            {RETROFIT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-extrabold text-[#0f172a]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UpgradeMachineryPage;
