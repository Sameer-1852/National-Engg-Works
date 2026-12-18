import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  CheckCircle2,
  ArrowRight,
  Play,
  Sliders,
  ArrowUpRight,
  Shield,
  ShieldCheck,
  Target,
  Network,
  Headphones,
  Store,
  Factory,
  PackageCheck,
  Handshake,
  Utensils,
  Phone,
  MessageSquare,
  Send,
  Lock,
  Cpu,
  Code2,
  Sparkles,
  SlidersHorizontal,
  Building2,
  Gauge,
  Wrench,
  Bookmark,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const HomePage = () => {
  const { machinery, openQuoteModal, submitEnquiry, showToast } = useApp();

  // Desktop RFQ Form State
  const [rfqForm, setRfqForm] = useState({
    customerName: "",
    email: "",
    companyName: "",
    machineryModel: "Sheetfed Offset Printing Machines",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Mobile RFQ Form State (Matching Screenshot)
  const [mobileCapacity, setMobileCapacity] = useState("Small Scale");
  const [mobileCategory, setMobileCategory] = useState("Sheetfed Offset Printing Machines");
  const [mobilePhone, setMobilePhone] = useState("+91 98765 43210");
  const [mobileSubmitting, setMobileSubmitting] = useState(false);
  const [mobileUnitsTab, setMobileUnitsTab] = useState("ALL");

  const featuredMachines =
    machinery.filter((m) => m.featuredOnHome).length >= 6
      ? machinery.filter((m) => m.featuredOnHome).slice(0, 6)
      : machinery.slice(0, 6);

  const handleRfqSubmit = async (e) => {
    e.preventDefault();
    if (!rfqForm.customerName.trim() || !rfqForm.email.trim()) {
      showToast("Please provide your full name and corporate email.", "error");
      return;
    }
    try {
      setSubmitting(true);
      await submitEnquiry({
        ...rfqForm,
        enquiryType: "Quick RFQ",
      });
      showToast("Business quote & engineering datasheet request saved! Expect a response within 24 hours.");
      setRfqForm({
        customerName: "",
        email: "",
        companyName: "",
        machineryModel: "Sheetfed Offset Printing Machines",
        message: "",
      });
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to submit RFQ.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleMobileRfqSubmit = async (e) => {
    e.preventDefault();
    if (!mobilePhone.trim()) {
      showToast("Please enter your Phone or WhatsApp number.", "error");
      return;
    }
    try {
      setMobileSubmitting(true);
      await submitEnquiry({
        customerName: "Mobile Plant Manager",
        phone: mobilePhone.trim(),
        email: "plant.inquiry@mobile-client.com",
        machineryModel: mobileCategory,
        enquiryType: "Mobile Fast-Track RFQ",
        targetOutput: mobileCapacity,
        message: `Mobile Fast-Track RFQ: Target Capacity: ${mobileCapacity}, Category: ${mobileCategory}`,
      });
      showToast("RFQ successfully submitted to Engineering Desk! A specialist will contact you shortly.");
    } catch (err) {
      showToast("Failed to submit RFQ.", "error");
    } finally {
      setMobileSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* ========================================================================= */}
      {/* 📱 MOBILE VIEW SCREEN (PIXEL-PERFECT MATCH FOR USER MOBILE SCREENSHOT)   */}
      {/* ========================================================================= */}
      <div className="block md:hidden pb-24 bg-white text-[#0f172a] font-sans antialiased">
        {/* 1. MOBILE HERO SECTION */}
        <section className="px-4 pt-5 pb-6 bg-[#f8fafc] border-b border-slate-200">
          {/* Top Badges Row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-[#dbeafe] text-[#1e40af] border border-blue-200 text-[10.5px] font-mono-tech font-extrabold px-2.5 py-1 rounded">
              <Sparkles className="w-3 h-3 text-[#d97706]" />
              <span>NATIONAL ENGINEERING WORKS • NEW</span>
            </span>
            <span className="inline-flex items-center bg-[#ffedd5] text-[#9a3412] text-[10.5px] font-mono-tech font-extrabold px-2.5 py-1 rounded">
              PRINTING MACHINERY
            </span>
          </div>

          {/* Big Bold Headline */}
          <h1 className="text-[27px] font-extrabold text-[#0f172a] leading-[1.18] tracking-tight">
            Engineering Excellence in{" "}
            <span className="text-[#d97706]">Printing Technology</span>
          </h1>

          {/* Description */}
          <p className="text-slate-600 text-[12.5px] leading-relaxed mt-2.5">
            Delivering Precision-Engineered Sheetfed Offset Printing Machinery for Modern Printing Businesses.
          </p>

          {/* Hero Action Buttons */}
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="w-full h-11 bg-[#d97706] hover:bg-[#b45309] text-white font-extrabold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Instant Machinery RFQ</span>
            </button>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden md:flex w-full h-11 bg-[#dbeafe] hover:bg-[#bfdbfe] text-[#1e40af] font-bold text-xs rounded-md items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Headphones className="w-4 h-4" />
              <span>Consult Plant Engineer</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mt-4 bg-white rounded-lg border border-slate-200 shadow-2xs py-3 px-2 grid grid-cols-3 divide-x divide-slate-200 text-center">
            <div className="px-1">
              <div className="text-lg font-black text-[#0f172a]">NEW</div>
              <div className="text-[9px] font-mono-tech text-slate-500 uppercase font-bold tracking-wider mt-0.5">
                OEM FACTORY
              </div>
            </div>
            <div className="px-1">
              <div className="text-lg font-black text-[#0f172a]">OFFSET</div>
              <div className="text-[9px] font-mono-tech text-slate-500 uppercase font-bold tracking-wider mt-0.5">
                SHEETFED PRESS
              </div>
            </div>
            <div className="px-1">
              <div className="text-lg font-black text-[#0f172a]">QUALITY</div>
              <div className="text-[9px] font-mono-tech text-slate-500 uppercase font-bold tracking-wider mt-0.5">
                INDUSTRIAL GRADE
              </div>
            </div>
          </div>
        </section>

        {/* 2. SELECT PRODUCTION INTENT SECTION */}
        <section className="px-4 py-6 border-b border-slate-200">
          <div className="text-[10px] font-mono-tech text-slate-500 uppercase font-bold tracking-widest">
            BASIC INTENT / SIZING
          </div>
          <div className="flex items-center justify-between mt-1 mb-4">
            <h2 className="text-lg font-black text-[#0f172a]">
              Select Production Intent
            </h2>
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          </div>

          <div className="space-y-3.5">
            {/* Card 1: Start Your Printing Business */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-[#e0e7ff] text-[#3730a3] flex items-center justify-center">
                  <Factory className="w-4 h-4" />
                </div>
                <span className="bg-[#e0e7ff] text-[#3730a3] text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  NEW SETUP
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0f172a] mt-2.5">
                Start Your Printing Business
              </h3>
              <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                Reliable sheetfed offset printing machinery and practical setup guidance for launching a dependable new printing operation.
              </p>
              <Link
                to="/solutions/start-your-business"
                className="inline-flex items-center gap-1 text-[10.5px] font-mono-tech font-bold text-[#d97706] hover:text-[#b45309] mt-3 uppercase"
              >
                <span>EXPLORE STARTUP SOLUTIONS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Card 2: Find the Right Printing Machinery */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-[#e0e7ff] text-[#3730a3] flex items-center justify-center">
                  <Sliders className="w-4 h-4" />
                </div>
                <span className="bg-[#ffedd5] text-[#9a3412] text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  Press Selection
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0f172a] mt-2.5">
                Find the Right Printing Machinery
              </h3>
              <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                Explore printing press machinery matched to your production workflow, sheet handling needs, and commercial printing goals.
              </p>
              <Link
                to="/solutions/find-machinery"
                className="inline-flex items-center gap-1 text-[10.5px] font-mono-tech font-bold text-[#d97706] hover:text-[#b45309] mt-3 uppercase"
              >
                <span>EXPLORE MACHINERY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Card 3: Upgrade & Scale Your Production */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-[#e0e7ff] text-[#3730a3] flex items-center justify-center">
                  <Gauge className="w-4 h-4" />
                </div>
                <span className="bg-[#e0e7ff] text-[#3730a3] text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  Scale &amp; Upgrade
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-[#0f172a] mt-2.5">
                Upgrade &amp; Scale Your Production
              </h3>
              <p className="text-[11.5px] text-slate-600 leading-relaxed mt-1">
                Improve pressroom productivity with upgraded printing press machinery, reliable components, and customized engineering solutions.
              </p>
              <Link
                to="/solutions/upgrade-scale"
                className="inline-flex items-center gap-1 text-[10.5px] font-mono-tech font-bold text-[#d97706] hover:text-[#b45309] mt-3 uppercase"
              >
                <span>EXPLORE UPGRADE SOLUTIONS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 3. FLAGSHIP PRODUCTION UNITS */}
        <section className="px-4 py-6 border-b border-slate-200 bg-[#f8fafc]">
          <div className="text-[10px] font-mono-tech text-slate-500 uppercase font-bold tracking-widest">
            DIRECT OEM LINEUP
          </div>
          <div className="flex items-center justify-between mt-1 mb-4">
            <h2 className="text-lg font-black text-[#0f172a]">
              Flagship Production Units
            </h2>
            <div className="flex items-center gap-1 bg-slate-200 p-0.5 rounded">
              <button
                type="button"
                onClick={() => setMobileUnitsTab("ALL")}
                className={`px-2 py-0.5 text-[9.5px] font-mono-tech font-bold rounded transition-colors ${mobileUnitsTab === "ALL"
                  ? "bg-[#0d1829] text-white"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                ALL UNITS
              </button>
              <button
                type="button"
                onClick={() => setMobileUnitsTab("MIXING")}
                className={`px-2 py-0.5 text-[9.5px] font-mono-tech font-bold rounded transition-colors ${mobileUnitsTab === "MIXING"
                  ? "bg-[#0d1829] text-white"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                OFFSET
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {/* Unit 1: Sheetfed Offset Printing Machine */}
            <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
              <div className="relative h-48 bg-slate-100">
                <img
                  src="/images/cat-sm250s.png"
                  alt="Sheetfed Offset Printing Machine"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 bg-[#0d1829] text-white text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  AB-SM250S
                </span>
                <span className="absolute top-2.5 right-2.5 bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  OFFSET PRESS
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#0f172a] leading-tight">
                    Sheetfed Offset Printing Machine
                  </h3>
                  <span className="text-[10px] font-mono-tech text-blue-700 font-extrabold uppercase shrink-0">
                    PRECISION
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Designed for professional printing operations with a focus on precision, efficient sheet handling, and dependable production performance.
                </p>

                <div className="mt-3 bg-[#f1f5f9] rounded-lg p-2.5 grid grid-cols-3 divide-x divide-slate-200 text-center">
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      CATEGORY
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Sheetfed
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      BUILD
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Industrial
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      CONTROL
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Precision
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <Link
                    to="/products/AB-SM250S"
                    className="w-full h-10 bg-[#d97706] hover:bg-[#b45309] text-white font-extrabold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Unit 2: Printing Press Machinery */}
            <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
              <div className="relative h-48 bg-slate-100">
                <img
                  src="/images/cat-ds650.png"
                  alt="Printing Press Machinery"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 bg-[#0d1829] text-white text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  AB-DS650
                </span>
                <span className="absolute top-2.5 right-2.5 bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  PRESS SYSTEM
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#0f172a] leading-tight">
                    Printing Press Machinery
                  </h3>
                  <span className="text-[10px] font-mono-tech text-blue-700 font-extrabold uppercase shrink-0">
                    HEAVY DUTY
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Precision-engineered printing press equipment built for reliable sheet registration and consistent commercial output.
                </p>

                <div className="mt-3 bg-[#f1f5f9] rounded-lg p-2.5 grid grid-cols-3 divide-x divide-slate-200 text-center">
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      TYPE
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Commercial
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      HANDLING
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Sheetfed
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      SUPPORT
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      NEW OEM
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <Link
                    to="/products/AB-DS650"
                    className="w-full h-10 bg-[#d97706] hover:bg-[#b45309] text-white font-extrabold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Unit 3: Printing Machine Components & Finishing */}
            <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
              <div className="relative h-48 bg-slate-100">
                <img
                  src="/images/cat-bs450.png"
                  alt="Printing Machine Components"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 bg-[#0d1829] text-white text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  AB-BS450
                </span>
                <span className="absolute top-2.5 right-2.5 bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded">
                  COMPONENTS
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#0f172a] leading-tight">
                    Printing Machine Components
                  </h3>
                  <span className="text-[10px] font-mono-tech text-blue-700 font-extrabold uppercase shrink-0">
                    OEM PARTS
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Precision-machined rollers, cylinders, gears, and customized pressroom solutions engineered for lasting reliability.
                </p>

                <div className="mt-3 bg-[#f1f5f9] rounded-lg p-2.5 grid grid-cols-3 divide-x divide-slate-200 text-center">
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      QUALITY
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Inspected
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      FINISH
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Precision
                    </div>
                  </div>
                  <div className="px-1">
                    <div className="text-[8.5px] font-mono-tech text-slate-500 uppercase font-bold">
                      FITMENT
                    </div>
                    <div className="text-xs font-black text-[#0f172a] mt-0.5">
                      Custom
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <Link
                    to="/products/AB-BS450"
                    className="w-full h-10 bg-[#d97706] hover:bg-[#b45309] text-white font-extrabold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. THE NEW ENGINEERING STANDARD (DARK NAVY CARD) */}
        <section className="px-4 py-6">
          <div className="bg-[#0d1829] rounded-2xl p-5 text-white shadow-xl border border-slate-800">
            <div className="flex items-center gap-1.5 text-amber-400 text-[10px] font-mono-tech uppercase font-bold tracking-widest">
              <Shield className="w-3.5 h-3.5" />
              <span>FACTORY STANDARDS</span>
            </div>
            <h2 className="text-base font-black text-white mt-1">
              The NEW Engineering Standard
            </h2>

            <div className="space-y-3 mt-4">
              {/* Feature 1 */}
              <div className="bg-[#152338] rounded-xl p-3.5 border border-slate-700/60 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800/90 text-amber-400 flex items-center justify-center shrink-0 border border-slate-700">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">
                    Rigid Heavy-Duty Structural Frame
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Engineered to reduce vibration and maintain consistent print registration during production runs.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="bg-[#152338] rounded-xl p-3.5 border border-slate-700/60 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800/90 text-amber-400 flex items-center justify-center shrink-0 border border-slate-700">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">
                    Precision Machining &amp; Quality Checks
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Every cylinder, gear, and press assembly is inspected to support dependable printing performance.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-[#152338] rounded-xl p-3.5 border border-slate-700/60 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800/90 text-amber-400 flex items-center justify-center shrink-0 border border-slate-700">
                  <Headphones className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">
                    Dedicated Technical &amp; Parts Support
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                    Responsive engineering assistance and genuine printing machine components whenever your pressroom needs them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. REQUEST LINE SPECIFICATION & PRICING FORM */}
        <section className="px-4 py-6 bg-[#f8fafc] border-t border-slate-200">
          <div className="text-[10px] font-mono-tech text-[#d97706] uppercase font-bold tracking-widest">
            FAST-TRACK RFQ DESK
          </div>
          <h2 className="text-base font-black text-[#0f172a] mt-1">
            Request Line Specification &amp; Pricing
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
            Submit requirements directly to our senior plant layout engineers.
          </p>

          <form onSubmit={handleMobileRfqSubmit} className="mt-4 space-y-3.5">
            {/* Target Production Capacity */}
            <div>
              <label className="block text-[10px] font-mono-tech uppercase font-bold text-slate-600 mb-1.5 tracking-wider">
                TARGET PRODUCTION CAPACITY
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Small Scale", "Medium Scale", "Industrial"].map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setMobileCapacity(cap)}
                    className={`h-9 text-[11px] font-mono-tech font-bold rounded border transition-colors cursor-pointer ${mobileCapacity === cap
                      ? "bg-[#dbeafe] text-[#1e40af] border-blue-400"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>

            {/* Equipment Category */}
            <div>
              <label className="block text-[10px] font-mono-tech uppercase font-bold text-slate-600 mb-1.5 tracking-wider">
                EQUIPMENT CATEGORY
              </label>
              <select
                value={mobileCategory}
                onChange={(e) => setMobileCategory(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded text-xs text-[#0f172a] font-medium focus:outline-none focus:border-[#d97706]"
              >
                <option value="Sheetfed Offset Printing Machines">Sheetfed Offset Printing Machines</option>
                <option value="Printing Press Machinery">Printing Press Machinery</option>
                <option value="Printing Machine Components">Printing Machine Components</option>
                <option value="Customized Machinery Solutions">Customized Machinery Solutions</option>
              </select>
            </div>

            {/* Plant Manager Phone / WhatsApp */}
            <div>
              <label className="block text-[10px] font-mono-tech uppercase font-bold text-slate-600 mb-1.5 tracking-wider">
                PLANT MANAGER PHONE / WHATSAPP
              </label>
              <input
                type="tel"
                required
                value={mobilePhone}
                onChange={(e) => setMobilePhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full h-10 px-3 bg-white border border-slate-200 rounded text-xs font-mono-tech text-[#0f172a] focus:outline-none focus:border-[#d97706]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={mobileSubmitting}
              className="w-full h-11 bg-[#d97706] hover:bg-[#b45309] text-white font-extrabold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{mobileSubmitting ? "Submitting..." : "Submit RFQ to Engineering Desk"}</span>
            </button>
          </form>

          {/* Quick Contact Buttons Row */}
          <div className="grid grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-slate-200">
            <a
              href="https://wa.me/13125552253"
              target="_blank"
              rel="noreferrer"
              className="h-10 rounded bg-[#dbeafe] text-[#1e40af] font-bold text-[10.5px] font-mono-tech uppercase flex items-center justify-center gap-1.5 hover:bg-[#bfdbfe] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WHATSAPP DESK</span>
            </a>
            <a
              href="tel:+18004927325"
              className="h-10 rounded bg-[#dbeafe] text-[#1e40af] font-bold text-[10.5px] font-mono-tech uppercase flex items-center justify-center gap-1.5 hover:bg-[#bfdbfe] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>HOTLINE CALL</span>
            </a>
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* 💻 DESKTOP VIEW SCREEN (ORIGINAL DESKTOP EXPERIENCE FULLY PRESERVED)      */}
      {/* ========================================================================= */}
      <div className="hidden md:block">
        {/* 1. HERO SECTION */}
        <section
          className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-16 lg:py-22 border-b border-slate-800"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        >
          {/* Dark Gradient Overlay for Text Readability over Cover Image */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#091220]/90 via-[#0d1829]/75 to-[#0d1829]/55 pointer-events-none" />

          <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Content */}
              <div className="lg:col-span-6 space-y-6">
                {/* <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/80 px-3.5 py-1.5 rounded text-[11px] font-mono-tech text-[#f59e0b] font-semibold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
                  <span>NEW – NATIONAL ENGINEERING WORKS • B2B INDUSTRIAL SYSTEMS</span>
                </div> */}

                <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.12] tracking-tight">
                  Engineering Excellence
                  <br />
                  in <span className="text-[#f59e0b]">Printing Technology</span>
                </h1>

                <p className="text-slate-300 text-base sm:text-[17px] leading-relaxed max-w-xl">
                  Delivering Precision-Engineered Sheetfed Offset Printing Machinery for Modern Printing Businesses. National Engineering Works is dedicated to manufacturing reliable industrial printing machinery designed to deliver precision, productivity, and consistent performance.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openQuoteModal()}
                    className="inline-flex items-center gap-2.5 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs tracking-wider uppercase px-6 py-4 rounded shadow-lg shadow-amber-950/40 transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>REQUEST A QUOTE</span>
                  </button>

                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center bg-slate-800/70 hover:bg-slate-700/80 text-white font-bold text-xs tracking-wider uppercase px-7 py-4 rounded border border-slate-600/80 backdrop-blur-xs transition-all"
                  >
                    EXPLORE OUR PRODUCTS
                  </Link>
                </div>
              </div>

              {/* Right Image with Technical Overlays */}
              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900 ring-1 ring-white/10">
                  <img
                    src="/images/home-hero.png"
                    alt="National Engineering Works Sheetfed Offset Printing Machinery"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STATS BAR */}
        <section className="bg-[#dce8f8] border-b border-slate-200/80 py-8">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-slate-300/70">
              <div className="lg:px-4 first:lg:pl-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0f172a]">OEM</div>
                <div className="text-[11px] font-mono-tech text-slate-600 uppercase tracking-wider mt-1">
                  DIRECT MACHINERY MANUFACTURING
                </div>
              </div>

              <div className="lg:px-8">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#d97706]">OFFSET</div>
                <div className="text-[11px] font-mono-tech text-slate-600 uppercase tracking-wider mt-1">
                  SHEETFED PRINTING SPECIALISTS
                </div>
              </div>

              <div className="lg:px-8">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0f172a]">QUALITY</div>
                <div className="text-[11px] font-mono-tech text-slate-600 uppercase tracking-wider mt-1">
                  PRECISION-ENGINEERED PRESSES
                </div>
              </div>

              <div className="lg:px-8">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#334e68]">SUPPORT</div>
                <div className="text-[11px] font-mono-tech text-slate-600 uppercase tracking-wider mt-1">
                  DEDICATED TECHNICAL ASSISTANCE
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MACHINERY SOLUTIONS TAILORED TO YOUR GROWTH STAGE */}
        <section className="bg-[#eef4fc] py-16 lg:py-20 border-b border-slate-200/70">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] leading-tight">
                Machinery Solutions Tailored to Your
                <br />
                Growth Stage
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] mt-3 leading-relaxed">
                From new printing press startups to expanding industrial production facilities, choose your operational stage to explore suitable printing machinery solutions and engineering guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {/* Card 1: Start Your Printing Business */}
              <div className="bg-white rounded-xl p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0f172a]">Start Your Printing Business</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mt-2.5">
                    Explore reliable printing machinery solutions designed to help new printing businesses establish efficient and dependable production operations.
                  </p>

                  <div className="mt-6 bg-[#f1f6fd] rounded-lg p-4 space-y-3">
                    <div className="text-[10px] font-mono-tech text-slate-500 uppercase tracking-wider font-semibold">
                      INCLUDED SUPPORT:
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Pressroom Layout &amp; Setup Consultation</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Practical Sheetfed Offset Printing Machine Guidance</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Machinery Selection Aligned with Production Goals</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/solutions/start-your-business"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>EXPLORE STARTUP SOLUTIONS</span>
                </Link>
              </div>

              {/* Card 2: Find the Right Printing Machinery */}
              <div className="bg-white rounded-xl p-7 shadow-md border-2 border-[#f59e0b] flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0f172a]">Find the Right Printing Machinery</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mt-2.5">
                    Find the right industrial printing machinery based on your production requirements, operational needs, and manufacturing goals.
                  </p>

                  <div className="mt-6 bg-[#f1f6fd] rounded-lg p-4 space-y-3">
                    <div className="text-[10px] font-mono-tech text-slate-500 uppercase tracking-wider font-semibold">
                      KEY HIGHLIGHTS:
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#334e68] shrink-0 mt-0.5" />
                      <span>Guided Selection by Printing Application &amp; Workflow</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#334e68] shrink-0 mt-0.5" />
                      <span>Rigid Industrial Construction &amp; Precision Machining</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#334e68] shrink-0 mt-0.5" />
                      <span>Dependable Sheet Handling &amp; Operator-Friendly Controls</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/solutions/find-machinery"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>EXPLORE MACHINERY</span>
                </Link>
              </div>

              {/* Card 3: Upgrade & Scale Your Production */}
              <div className="bg-white rounded-xl p-7 shadow-xs border border-slate-200/90 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0f172a]">Upgrade &amp; Scale Your Production</h3>
                  <p className="text-slate-600 text-xs leading-relaxed mt-2.5">
                    Enhance production efficiency with reliable printing press machinery, precision components, and scalable solutions for growing printing operations.
                  </p>

                  <div className="mt-6 bg-[#f1f6fd] rounded-lg p-4 space-y-3">
                    <div className="text-[10px] font-mono-tech text-slate-500 uppercase tracking-wider font-semibold">
                      INDUSTRIAL CAPABILITIES:
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Pressroom Upgrades &amp; Workflow Efficiency Improvements</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Replacement Components &amp; Customized Machinery Solutions</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                      <span>Direct Engineering Consultation for Plant Expansion</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/solutions/upgrade-scale"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>EXPLORE UPGRADE SOLUTIONS</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TURNKEY OEM & INDUSTRIAL SYSTEMS */}
        <section className="bg-[#f8fafd] py-16 lg:py-20 border-b border-slate-200/70">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden shadow-lg border border-slate-200">
                  <img
                    src="/images/home-factory.png"
                    alt="National Engineering Works Manufacturing Facility"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#334e68] uppercase tracking-wider font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#334e68]" />
                  <span>INDUSTRIAL MACHINERY MANUFACTURING</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] leading-tight">
                  National Engineering Works:
                  <br />
                  Precision, Durability, and
                  <br />
                  Consistent Performance
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed">
                  National Engineering Works (NEW) is dedicated to industrial machinery manufacturing, specializing in sheetfed offset printing machines. Designed for commercial and industrial printing businesses, our machinery combines solid mechanical construction with dependable everyday performance.
                </p>

                <p className="text-slate-600 text-sm leading-relaxed">
                  From sheetfed offset printing machines and press machinery to essential printing machine components and customized machinery solutions, every unit is built with careful attention to precision, efficient sheet handling, and reliable production quality.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#e6effa] rounded-lg p-4 border border-blue-200/50">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0f172a]">
                      <Cpu className="w-4 h-4 text-[#d97706]" />
                      <span>Precision Fabrication</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Rigid structural frames and accurately machined parts help reduce vibration for consistent print quality.
                    </p>
                  </div>

                  <div className="bg-[#e6effa] rounded-lg p-4 border border-blue-200/50">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0f172a]">
                      <Code2 className="w-4 h-4 text-[#d97706]" />
                      <span>Customized Solutions</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Machinery configurations and pressroom support tailored to your printing facility&apos;s production needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EQUIPMENT CATALOG (6 FEATURED MACHINERY CARDS) */}
        <section className="bg-[#eef4fc] py-16 lg:py-20 border-b border-slate-200/70">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-widest">
                  EQUIPMENT CATALOG
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mt-1">
                  Our Industrial Printing Machinery
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d97706] hover:text-[#b45309] transition-colors shrink-0"
              >
                <span>View Machinery Line</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredMachines.map((item, idx) => {
                const isOrangeBadge =
                  item.homeBadgeRight === "250 KG FLOUR" ||
                  item.homeBadgeRight === "LAMINATING SPEC" ||
                  idx === 0 ||
                  idx === 3;

                return (
                  <div
                    key={item._id || item.modelCode}
                    className="bg-white rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow border border-slate-200/90 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Container with Top Badges */}
                      <div className="relative bg-[#dbe8f8] p-3.5 pb-4">
                        <div className="relative rounded-lg overflow-hidden h-48 bg-slate-100">
                          <img
                            src={item.homeImage || item.catalogImage || "/images/home-mach-1.png"}
                            alt={item.homeTitle || item.machineryName}
                            className="w-full h-full object-cover"
                          />
                          {/* Top Left Model Badge */}
                          <span className="absolute top-2.5 left-2.5 bg-[#0d1829] text-white text-[10px] font-mono-tech font-semibold px-2.5 py-1 rounded-xs">
                            {item.homeCode || item.modelCode}
                          </span>
                          {/* Top Right Spec Badge */}
                          {item.homeBadgeRight && (
                            <span
                              className={`absolute top-2.5 right-2.5 text-white text-[10px] font-mono-tech font-semibold px-2.5 py-1 rounded-xs ${isOrangeBadge ? "bg-[#d97706]" : "bg-[#3b526b]"
                                }`}
                            >
                              {item.homeBadgeRight}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-6 pb-4">
                        <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-wider font-semibold">
                          {item.homeCategoryLabel || item.categoryLabel}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                          {item.homeTitle || item.machineryName}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">
                          {item.homeDescription || item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <Link
                        to={`/products/${item.modelCode}`}
                        className="block w-full text-center bg-[#dce8f8] hover:bg-[#c8dbf5] text-[#0f172a] font-bold text-xs py-3 rounded transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. INDUSTRIAL ADVANTAGE */}
        <section className="bg-[#f8fafd] py-16 lg:py-20 border-b border-slate-200/70">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-xs font-mono-tech text-slate-500 uppercase tracking-widest">
                INDUSTRIAL ADVANTAGE
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mt-1.5 leading-tight">
                Why Printing Businesses Trust
                <br />
                National Engineering Works
              </h2>
              <p className="text-slate-600 text-sm mt-3">
                Industrial machinery is an investment in dependable production. Our printing machinery is engineered with a focus on precision, quality, and consistent performance.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5 text-[#d97706]" />
                </div>
                <h3 className="text-base font-bold text-[#0f172a]">Quality Engineering</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Built with durable industrial materials, rigid structural frames, and precision-machined mechanical components.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Target className="w-5 h-5 text-[#d97706]" />
                </div>
                <h3 className="text-base font-bold text-[#0f172a]">Reliable Performance</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Engineered for steady pressroom productivity, accurate sheet handling, and consistent printing results.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Network className="w-5 h-5 text-[#d97706]" />
                </div>
                <h3 className="text-base font-bold text-[#0f172a]">Industrial Solutions</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Sheetfed offset printing machines, press machinery, components, and customized machinery solutions for your facility.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Headphones className="w-5 h-5 text-[#d97706]" />
                </div>
                <h3 className="text-base font-bold text-[#0f172a]">Dedicated Support</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Direct technical assistance from our engineering team, installation guidance, and dependable spare parts support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. SECTOR APPLICATIONS */}
        <section className="bg-[#dce8f8] py-16 lg:py-20">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <div className="text-xs font-mono-tech text-slate-600 uppercase tracking-widest">
                  SECTOR APPLICATIONS
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mt-1 leading-tight">
                  Industries Served by Our
                  <br />
                  Printing Machinery
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Dependable sheetfed offset printing machines and customized machinery solutions supporting diverse commercial and industrial printing sectors.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                    <Store className="w-4 h-4 text-[#d97706]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Commercial Print Shops</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Growing print businesses producing brochures, stationery, flyers, and general commercial sheetfed print jobs.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-slate-500 font-semibold">
                  COMMERCIAL PRINT
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                    <Factory className="w-4 h-4 text-[#d97706]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Industrial Printing Plants</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    High-volume printing facilities requiring robust offset press machinery and reliable long-run production performance.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-slate-500 font-semibold">
                  HIGH-VOLUME PRESS
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-[#f59e0b] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded bg-amber-100 flex items-center justify-center mb-4">
                    <PackageCheck className="w-4 h-4 text-[#d97706]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Packaging &amp; Carton Printers</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Paperboard and carton printing operations focused on crisp sheetfed printing quality and dependable registration.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-[#d97706] font-bold">
                  PRECISION OFFSET
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                    <Handshake className="w-4 h-4 text-[#d97706]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Publishing Houses</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Book, catalog, and publication printers needing consistent impression quality and efficient sheet handling.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-slate-500 font-semibold">
                  PUBLICATION READY
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                    <Utensils className="w-4 h-4 text-[#d97706]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Label &amp; Paper Converters</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Specialty paper converters and label printers seeking durable press machinery and customized engineering solutions.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[10px] font-mono-tech text-slate-500 font-semibold">
                  CUSTOM SOLUTIONS
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. B2B ENGINEERING CONSULTATION & QUICK RFQ FORM */}
        <section className="bg-[#0d1829] py-16 lg:py-20 text-white">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Info */}
              <div className="lg:col-span-6 space-y-6">
                <div className="text-xs font-mono-tech text-[#f59e0b] uppercase tracking-widest font-semibold">
                  • B2B ENGINEERING CONSULTATION
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Looking for the Right Printing
                  <br />
                  Machinery?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Tell us about your production requirements. Our engineering team will review your printing needs and guide you toward the right sheetfed offset printing machinery or press solution.
                </p>

                <div className="pt-4 border-t border-slate-800 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded bg-amber-950/80 border border-amber-700/50 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#f59e0b]" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech text-slate-400 uppercase">
                        DIRECT ENGINEERING HOTLINE
                      </div>
                      <div className="text-lg font-bold text-white">+91 98765 43210</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono-tech text-slate-400 uppercase">
                        WHATSAPP TECHNICAL DESK
                      </div>
                      <div className="text-lg font-bold text-white">+91 98765 43210</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Form Box */}
              <div className="lg:col-span-6">
                <div className="bg-[#111e33] border border-slate-700/80 rounded-xl p-8 shadow-2xl">
                  <h3 className="text-xl font-bold text-white tracking-wide uppercase">
                    REQUEST LINE SPECIFICATION &amp; PRICING
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill out the technical parameters below for rapid factory direct pricing.
                  </p>

                  <form onSubmit={handleRfqSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold font-mono-tech uppercase text-slate-300 mb-1.5">
                        CONTACT NAME <span className="text-[#f59e0b]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={rfqForm.customerName}
                        onChange={(e) => setRfqForm({ ...rfqForm, customerName: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full h-11 px-3.5 rounded bg-[#162235] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d97706] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold font-mono-tech uppercase text-slate-300 mb-1.5">
                          CORPORATE EMAIL <span className="text-[#f59e0b]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={rfqForm.email}
                          onChange={(e) => setRfqForm({ ...rfqForm, email: e.target.value })}
                          placeholder="manager@printingpress.com"
                          className="w-full h-11 px-3.5 rounded bg-[#162235] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d97706] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold font-mono-tech uppercase text-slate-300 mb-1.5">
                          COMPANY NAME
                        </label>
                        <input
                          type="text"
                          value={rfqForm.companyName}
                          onChange={(e) => setRfqForm({ ...rfqForm, companyName: e.target.value })}
                          placeholder="e.g. Modern Print Solutions"
                          className="w-full h-11 px-3.5 rounded bg-[#162235] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d97706] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold font-mono-tech uppercase text-slate-300 mb-1.5">
                        PRIMARY MACHINERY CATEGORY / MODEL
                      </label>
                      <select
                        value={rfqForm.machineryModel}
                        onChange={(e) => setRfqForm({ ...rfqForm, machineryModel: e.target.value })}
                        className="w-full h-11 px-3.5 rounded bg-[#162235] border border-slate-700 text-xs text-white focus:outline-none focus:border-[#d97706] transition-colors"
                      >
                        <option value="Sheetfed Offset Printing Machines">Sheetfed Offset Printing Machines</option>
                        <option value="Printing Press Machinery">Printing Press Machinery</option>
                        <option value="Printing Machine Components">Printing Machine Components</option>
                        <option value="Customized Machinery Solutions">Customized Machinery Solutions</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold font-mono-tech uppercase text-slate-300 mb-1.5">
                        PRODUCTION CAPACITY &amp; LINE REQUIREMENTS
                      </label>
                      <textarea
                        rows="3"
                        value={rfqForm.message}
                        onChange={(e) => setRfqForm({ ...rfqForm, message: e.target.value })}
                        placeholder="Provide details on your printing machinery requirements, expected production volume, pressroom space, and installation timeframe..."
                        className="w-full p-3.5 rounded bg-[#162235] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d97706] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-12 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? "Submitting Inquiry..." : "Submit Line RFQ Request"}</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
