import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Store,
  Compass,
  FlaskConical,
  Truck,
  Croissant,
  TrendingUp,
  Sliders,
  ArrowRight,
  Info,
  Lock,
  Users,
  Phone,
  MessageSquare,
  ClipboardList,
  Send,
  HelpCircle,
  X,
  User,
  Mail,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const STARTUP_PROFILES = [
  {
    code: "PROFILE A // COMMERCIAL PRINT SHOP",
    outputLabel: "Small to\nMedium Scale",
    title: "Commercial Brochures, Flyers & Stationery",
    description:
      "Designed for new commercial printing shops focused on consistent sheetfed offset printing for everyday business materials and general print runs.",
    minFootprint: "Compact",
    powerSupply: "Industrial",
    dailyCapacity: "Commercial",
    leadTime: "On Enquiry",
    machines: [
      { name: "Sheetfed Offset Press", sub: "Core precision printing unit" },
      { name: "Sheet Handling Unit", sub: "Smooth feeder & alignment" },
      { name: "Press Components", sub: "Essential OEM spare parts" },
    ],
  },
  {
    code: "PROFILE B // PUBLICATION & BOOKS",
    outputLabel: "Medium\nScale",
    title: "Books, Catalogs & Publication Printing",
    description:
      "Engineered for steady, reliable impression quality and efficient sheet handling across booklets, catalogs, and multi-page print runs.",
    minFootprint: "Standard",
    powerSupply: "Industrial",
    dailyCapacity: "Medium Runs",
    leadTime: "On Enquiry",
    machines: [
      { name: "Sheetfed Offset Press", sub: "Dependable print registration" },
      { name: "Printing Press Machinery", sub: "Consistent run stability" },
      { name: "Finishing Support", sub: "Organized sheet delivery" },
    ],
  },
  {
    code: "PROFILE C // PACKAGING & CARTONS",
    outputLabel: "Commercial &\nIndustrial",
    title: "Packaging, Cartons & Paperboard Printing",
    description:
      "Suited for folding carton and paperboard printing businesses requiring rigid construction, steady impression pressure, and accurate registration.",
    minFootprint: "Industrial",
    powerSupply: "Industrial",
    dailyCapacity: "High Focus",
    leadTime: "On Enquiry",
    machines: [
      { name: "Industrial Offset Press", sub: "Reinforced structural frame" },
      { name: "Press Components", sub: "Balanced rollers & cylinders" },
      { name: "Custom Solutions", sub: "Tailored press configuration" },
    ],
  },
  {
    code: "PROFILE D // CUSTOM PRODUCTION",
    outputLabel: "Tailored\nSetup",
    title: "Customized Printing & Industrial Operations",
    description:
      "For printing businesses with specialized workflow, workspace, or production needs requiring customized machinery consultation and support.",
    minFootprint: "Custom",
    powerSupply: "Industrial",
    dailyCapacity: "Scalable",
    leadTime: "On Enquiry",
    machines: [
      { name: "Custom Machinery", sub: "Engineered to requirements" },
      { name: "Sheetfed Offset Press", sub: "Core printing press unit" },
      { name: "Technical Support", sub: "Direct OEM guidance" },
    ],
  },
];

const StartBusinessPage = () => {
  const { submitEnquiry, bookOneOnOneSession, showToast } = useApp();
  const formRef = useRef(null);

  // Book 1-on-1 Free Session Form State
  const [sessionForm, setSessionForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [isSubmittingSession, setIsSubmittingSession] = useState(false);
  const [sessionSuccess, setSessionSuccess] = useState(false);

  const handleBookSessionSubmit = async (e) => {
    e.preventDefault();
    if (!sessionForm.name.trim() || !sessionForm.phone.trim() || !sessionForm.email.trim()) {
      showToast("Please provide your Name, Mobile Number, and Email.", "error");
      return;
    }

    try {
      setIsSubmittingSession(true);
      await bookOneOnOneSession({
        name: sessionForm.name.trim(),
        phone: sessionForm.phone.trim(),
        email: sessionForm.email.trim(),
      });
      setSessionSuccess(true);
      showToast("Your 1-on-1 Free Session has been booked and saved in MongoDB!");
      setTimeout(() => {
        setSessionForm({ name: "", phone: "", email: "" });
        setSessionSuccess(false);
        setIsSessionModalOpen(false);
      }, 3000);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to book session. Please try again.", "error");
    } finally {
      setIsSubmittingSession(false);
    }
  };

  // Interactive Quick Pressroom Planning Estimator State
  const [calcProduct, setCalcProduct] = useState("Commercial Brochures & Flyers");
  const [calcOutput, setCalcOutput] = useState("Medium Commercial Scale");
  const [calcSpace, setCalcSpace] = useState("Standard Pressroom Space");
  const [calcDate, setCalcDate] = useState("Within 3 Months");

  // Dynamic Calculator Results
  const getCalculatorOutput = () => {
    if (calcProduct.includes("Packaging")) {
      return {
        load: "Industrial 3-Phase",
        units: "On Consultation",
        oven: "Sheetfed Offset Press",
        mixer: "Heavy-Duty Frame",
      };
    }
    if (calcProduct.includes("Books")) {
      return {
        load: "Industrial 3-Phase",
        units: "On Consultation",
        oven: "Printing Press Machinery",
        mixer: "Aligned Sheet Feed",
      };
    }
    if (calcProduct.includes("Custom")) {
      return {
        load: "As Required",
        units: "Custom Setup",
        oven: "Customized Solution",
        mixer: "Tailored Press Unit",
      };
    }
    return {
      load: "Industrial Power",
      units: "On Consultation",
      oven: "Sheetfed Offset Press",
      mixer: "Compact Press Setup",
    };
  };

  const calcResult = getCalculatorOutput();

  // Advisory Form State
  const [intakeForm, setIntakeForm] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    facilityLocation: "",
    targetOutput: "Medium Commercial Scale",
    message: "",
    ndaRequested: true,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleConfigurePath = (profile) => {
    const suiteText = profile.machines.map((m) => m.name).join(" + ");
    setIntakeForm((prev) => ({
      ...prev,
      targetOutput: profile.outputLabel.replace("\n", " "),
      message: `Selected Startup Profile: ${profile.title} (${profile.code}). Recommended Suite: ${suiteText}. Minimum Footprint: ${profile.minFootprint}, Power: ${profile.powerSupply}.`,
    }));
    showToast(`Populated consultation brief with ${profile.title}!`);
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTransferCalculator = () => {
    setIntakeForm((prev) => ({
      ...prev,
      targetOutput: calcOutput,
      message: `Pressroom Planning Estimate — Application: ${calcProduct}, Scale: ${calcOutput}, Workspace: ${calcSpace}, Target Timeline: ${calcDate}. Suggested Focus: ${calcResult.oven} (${calcResult.mixer}).`,
    }));
    showToast("Transferred utility sizing assessment to Advisory Intake Form!");
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    if (!intakeForm.customerName.trim() || !intakeForm.email.trim()) {
      showToast("Please fill in your Full Name and Work Email.", "error");
      return;
    }
    try {
      setSubmitting(true);
      await submitEnquiry({
        ...intakeForm,
        enquiryType: "Startup Venture Advisory",
      });
      showToast("Sizing brief submitted! A Senior Systems Engineer will contact you within 2 hours.");
      setIntakeForm({
        customerName: "",
        companyName: "",
        email: "",
        phone: "",
        facilityLocation: "",
        targetOutput: "Medium Commercial Scale",
        message: "",
        ndaRequested: true,
      });
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to submit advisory brief.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* 1. HERO SECTION */}
      <section className="py-10 lg:py-14 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          {/* Breadcrumb */}
          <div className="text-xs font-mono-tech text-slate-500 flex items-center gap-1.5 mb-5">
            <Link to="/" className="hover:text-slate-900">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-[#334e68]">Solutions</span>
            <span>&gt;</span>
            <span className="text-slate-900 font-semibold">
              Start Your Business &amp; Advisory
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#eff5fc] border border-blue-200/80 px-3 py-1 rounded text-[10.5px] font-mono-tech text-[#0f172a] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#d97706]" />
                <span>
                  // STAGE 01 // NEW PRINTING BUSINESS ADVISORY // ZERO-OBLIGATION CONSULTATION
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] leading-[1.15]">
                Start Your Printing Business: Expert
                <br />
                Guidance on Machinery, Setup &amp;
                <br />
                Production
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Turning commercial printing plans into reliable, productive operations. National Engineering Works partners with new printing business owners and entrepreneurs to discuss print applications, pressroom planning, and choosing the right sheetfed offset printing machinery from day one.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsSessionModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider px-6 py-4 rounded shadow-sm transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK 1–ON–1 SESSION FREE</span>
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Consultation Desk Box */}
            <div className="lg:col-span-5">
              <div className="bg-[#eff5fc] rounded-xl p-6 border border-blue-200/80 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-tech text-[#334e68] uppercase font-semibold">
                    CONSULTATION DESK
                  </span>
                  <span className="bg-[#dce8f8] text-[#0f172a] text-[10px] font-mono-tech font-bold px-2.5 py-0.5 rounded">
                    SLOTS OPEN TODAY
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#0f172a]">
                  Meet with Our Engineering Team
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Plan your pressroom confidently. We discuss your printing applications, workspace layout, and machinery goals before recommending equipment.
                </p>

                <div className="space-y-2 pt-1 text-xs font-mono-tech text-[#334e68]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#d97706]" />
                    <span>Direct Engineering Consultation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
                    <span>National Engineering Works (NEW)</span>
                  </div>
                </div>

                {/* <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSessionModalOpen(true)}
                    className="w-full bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>BOOK 1–ON–1 SESSION FREE</span>
                  </button>
                </div> */}
              </div>
            </div>
          </div>

          {/* 4 Metric Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            <div className="bg-[#eff5fc] rounded-xl p-5 border border-blue-100 flex items-center gap-4">
              <Store className="w-6 h-6 text-[#d97706] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold text-[#0f172a]">OEM</div>
                <div className="text-xs text-slate-600">Direct Factory Guidance</div>
              </div>
            </div>

            <div className="bg-[#eff5fc] rounded-xl p-5 border border-blue-100 flex items-center gap-4">
              <Compass className="w-6 h-6 text-[#d97706] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold text-[#0f172a]">Free</div>
                <div className="text-xs text-slate-600">Initial Setup Consultation</div>
              </div>
            </div>

            <div className="bg-[#eff5fc] rounded-xl p-5 border border-blue-100 flex items-center gap-4">
              <FlaskConical className="w-6 h-6 text-[#d97706] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold text-[#0f172a]">Tailored</div>
                <div className="text-xs text-slate-600">Press Selection Advice</div>
              </div>
            </div>

            <div className="bg-[#eff5fc] rounded-xl p-5 border border-blue-100 flex items-center gap-4">
              <Truck className="w-6 h-6 text-[#d97706] shrink-0" />
              <div>
                <div className="text-2xl font-extrabold text-[#0f172a]">Support</div>
                <div className="text-xs text-slate-600">Ongoing Technical Help</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE CRITICAL PILLARS OF A SUCCESSFUL COMMERCIAL BAKERY LAUNCH */}
      <section className="bg-[#f4f8fd] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              // THE ADVISORY FOUNDATION
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Three Key Pillars of a Successful Commercial
              <br />
              Printing Launch
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
              Careful planning around your print applications, market focus, and pressroom layout makes all the difference when launching a new printing business. Our engineering team helps you evaluate each step before investing in machinery.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {/* Pillar 1 */}
            <div className="bg-white rounded-xl p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Croissant className="w-5 h-5 text-[#d97706]" />
                </div>
                <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                  PILLAR 01
                </div>
                <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                  1. Defining Your Printing Applications
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Clarify the core print products you plan to offer so your machinery matches your substrates, quality goals, and everyday workflow.
                </p>

                <div className="space-y-3 mt-5 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Commercial Print:</strong> Brochures, flyers, stationery, and everyday business printing needs.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Publications &amp; Books:</strong> Catalogs, booklets, and multi-page runs requiring consistent impression quality.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Packaging &amp; Cartons:</strong> Paperboard and carton printing requiring steady registration and durable presses.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-[#eff5fc] rounded-lg p-3 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">KEY FOCUS:</span>
                <span className="font-bold text-[#0f172a]">
                  Commercial / Print / Packaging
                </span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white rounded-xl p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <TrendingUp className="w-5 h-5 text-[#d97706]" />
                </div>
                <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                  PILLAR 02
                </div>
                <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                  2. Planning Workflow &amp; Growth Stage
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Align your initial press setup with your target customers, expected job volume, and future expansion plans.
                </p>

                <div className="space-y-3 mt-5 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Right-Sized Investment:</strong> Choose dependable machinery suited for your launch stage without unnecessary complexity.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Consistent Quality:</strong> Build customer trust with accurate sheet handling and reliable sheetfed offset output.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Room to Scale:</strong> Plan your pressroom so additional presses and upgrades can be added smoothly later.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-[#eff5fc] rounded-lg p-3 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">GOAL:</span>
                <span className="font-bold text-[#0f172a]">
                  Sustainable Business Growth
                </span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white rounded-xl p-7 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Sliders className="w-5 h-5 text-[#d97706]" />
                </div>
                <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                  PILLAR 03
                </div>
                <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                  3. Selecting Reliable Printing Machinery
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Choose precision-engineered equipment backed by straightforward maintenance access, spare parts, and direct manufacturer support.
                </p>

                <div className="space-y-3 mt-5 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Core Printing Press:</strong> Sheetfed offset printing machines built for precision and industrial reliability.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>Space &amp; Utility Planning:</strong> Discussing floor layout, electrical requirements, and operator clearance.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                    <span>
                      <strong>After-Sales Support:</strong> Genuine printing machine components and responsive technical assistance from NEW.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-[#eff5fc] rounded-lg p-3 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">PARTNER:</span>
                <span className="font-bold text-[#0f172a]">
                  National Engineering Works
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMMERCIAL STARTUP PROFILES & MACHINERY SUITES */}
      <section className="bg-[#eef4fc] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
                // TURNKEY MACHINERY COMBINATIONS
              </div>
              <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
                Commercial Startup Profiles &amp; Machinery
                <br />
                Suites
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl">
                Explore 4 pre-engineered machinery paths mapped to specific daily output thresholds. Select any profile to automatically populate your consultation brief.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 inline-flex items-center gap-2 text-xs font-mono-tech text-[#334e68] shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
              <span>Tested for 24/7 continuous industrial duty cycle</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {STARTUP_PROFILES.map((prof, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-7 border border-slate-200/90 shadow-2xs flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block bg-[#dce8f8] text-[#0f172a] text-[10px] font-mono-tech font-bold px-2.5 py-1 rounded">
                        {prof.code}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0f172a] mt-2.5 leading-snug">
                        {prof.title}
                      </h3>
                    </div>
                    <div className="text-right font-mono-tech text-xs font-bold text-[#d97706] whitespace-pre-line shrink-0">
                      {prof.outputLabel}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    {prof.description}
                  </p>

                  {/* 3 Metric Bar */}
                  <div className="grid grid-cols-3 gap-2 bg-[#eff5fc] rounded-lg p-3 mt-4 text-xs">
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        MIN FOOTPRINT
                      </div>
                      <div className="font-mono-tech font-bold text-[#0f172a]">
                        {prof.minFootprint}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        POWER SUPPLY
                      </div>
                      <div className="font-mono-tech font-bold text-[#0f172a]">
                        {prof.powerSupply}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-500 uppercase">
                        DAILY CAPACITY
                      </div>
                      <div className="font-mono-tech font-bold text-[#0f172a]">
                        {prof.dailyCapacity}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Machinery Suite */}
                  <div className="mt-4">
                    <div className="text-[10px] font-mono-tech text-slate-500 uppercase mb-2">
                      RECOMMENDED MACHINERY SUITE:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {prof.machines.map((m, i) => (
                        <div key={i} className="bg-[#dce8f8] rounded p-2.5">
                          <div className="text-xs font-bold text-[#0f172a]">{m.name}</div>
                          <div className="text-[10px] text-slate-600 mt-0.5">{m.sub}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono-tech text-slate-500">
                    Turnkey Lead Time: <strong className="text-slate-700">{prof.leadTime}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleConfigurePath(prof)}
                    className="inline-flex items-center gap-1.5 bg-[#0d1829] hover:bg-slate-800 text-white font-mono-tech font-bold text-[11px] uppercase px-4 py-2.5 rounded transition-colors cursor-pointer"
                  >
                    <span>CONFIGURE THIS PATH</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 4. QUICK BAKERY UTILITY SIZING CALCULATOR */}
          <div className="mt-14 bg-[#0d1829] text-white rounded-2xl p-7 sm:p-10 shadow-xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left 7 Cols */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="text-[11px] font-mono-tech text-[#f59e0b] uppercase tracking-widest">
                    // ESTIMATION ENGINE
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Quick Pressroom Planning Estimator
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Select your intended printing focus and workspace details to prepare an initial overview for our engineering consultation team.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[10px] font-mono-tech text-slate-400 uppercase mb-1.5">
                      PRIMARY PRINTING APPLICATION
                    </label>
                    <select
                      value={calcProduct}
                      onChange={(e) => setCalcProduct(e.target.value)}
                      className="w-full h-11 px-3 rounded bg-white text-[#0f172a] text-xs font-semibold"
                    >
                      <option>Commercial Brochures &amp; Flyers</option>
                      <option>Books, Catalogs &amp; Publications</option>
                      <option>Packaging &amp; Folding Cartons</option>
                      <option>Custom &amp; Specialty Printing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-tech text-slate-400 uppercase mb-1.5">
                      PLANNED PRODUCTION SCALE
                    </label>
                    <select
                      value={calcOutput}
                      onChange={(e) => setCalcOutput(e.target.value)}
                      className="w-full h-11 px-3 rounded bg-white text-[#0f172a] text-xs font-semibold"
                    >
                      <option>Small Print Shop</option>
                      <option>Medium Commercial Scale</option>
                      <option>High-Volume Industrial</option>
                      <option>Custom Production Setup</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-tech text-slate-400 uppercase mb-1.5">
                      AVAILABLE WORKSPACE
                    </label>
                    <select
                      value={calcSpace}
                      onChange={(e) => setCalcSpace(e.target.value)}
                      className="w-full h-11 px-3 rounded bg-white text-[#0f172a] text-xs font-semibold"
                    >
                      <option>Compact Workshop</option>
                      <option>Standard Pressroom Space</option>
                      <option>Large Industrial Hall</option>
                      <option>Planning / Not Finalized</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-tech text-slate-400 uppercase mb-1.5">
                      TARGET LAUNCH TIMELINE
                    </label>
                    <select
                      value={calcDate}
                      onChange={(e) => setCalcDate(e.target.value)}
                      className="w-full h-11 px-3 rounded bg-white text-[#0f172a] text-xs font-semibold"
                    >
                      <option>Immediate / Urgent</option>
                      <option>Within 3 Months</option>
                      <option>Future Planning (3–6+ Months)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Planning Summary */}
              <div className="lg:col-span-5">
                <div className="bg-[#162235] rounded-xl p-6 border border-slate-700/80 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-mono-tech text-[#f59e0b] uppercase font-semibold">
                      PLANNING SUMMARY
                    </span>
                    <span className="bg-[#d97706] text-white text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded-xs">
                      OVERVIEW
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                        POWER SETUP
                      </div>
                      <div className="text-xl font-extrabold text-white mt-0.5">
                        {calcResult.load}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                        EST. CONFIGURATION
                      </div>
                      <div className="text-xl font-extrabold text-white mt-0.5">
                        {calcResult.units}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                        RECOMMENDED FOCUS
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {calcResult.oven}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                        BUILD PROFILE
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {calcResult.mixer}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/80 rounded p-3 flex items-start gap-2 text-[11px] font-mono-tech text-slate-300">
                    <Info className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span>
                      Exact machine specifications and electrical details are confirmed during direct consultation with our engineering team.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleTransferCalculator}
                    className="w-full h-11 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    TRANSFER ASSESSMENT TO ADVISORY FORM
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REQUEST YOUR FREE BAKERY BUSINESS ADVISORY CALL */}
      <section ref={formRef} className="bg-[#f8fafd] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
                  // ZERO-OBLIGATION CONSULTATION
                </div>
                <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
                  Request Your Free Printing
                  <br />
                  Business Advisory Call
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  Connect directly with a National Engineering Works engineer. We review your printing applications, workspace setup, and production goals before advising on machinery.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-4 h-4 text-[#d97706] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-extrabold text-[#0f172a]">
                      Confidential Consultation
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Your business plans, printing requirements, and project details are treated with full confidentiality.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#d97706] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-extrabold text-[#0f172a]">
                      Direct Technical Advisory
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Speak directly with knowledgeable engineering staff experienced in industrial printing machinery.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#d97706] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-extrabold text-[#0f172a]">
                      Practical Setup Guidance
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Helpful advice on pressroom spacing, sheetfed offset machine selection, and installation planning.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#eff5fc] rounded-xl p-4 border border-blue-100">
                <div className="text-[10px] font-mono-tech text-[#334e68] uppercase font-semibold mb-2.5">
                  PREFER DIRECT INSTANT CONTACT?
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+18004927325"
                    className="bg-white rounded-lg p-3 border border-slate-200 flex items-center gap-2.5 hover:border-[#d97706] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#d97706]" />
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-400">HOTLINE</div>
                      <div className="text-xs font-mono-tech font-bold text-[#0f172a]">
                        +1 (800) 492-7325
                      </div>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/13125550199"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white rounded-lg p-3 border border-slate-200 flex items-center gap-2.5 hover:border-emerald-500 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="text-[9.5px] font-mono-tech text-slate-400">WHATSAPP</div>
                      <div className="text-xs font-mono-tech font-bold text-[#0f172a]">
                        +1 (312) 555-0199
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Venture Sizing & Advisory Intake Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-9 shadow-lg border border-slate-200">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0f172a]">
                      Venture Sizing &amp; Advisory Intake
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fill in as much detail as known. Preliminary estimates are fully welcome.
                    </p>
                  </div>
                  <ClipboardList className="w-6 h-6 text-[#d97706]" />
                </div>

                <form onSubmit={handleIntakeSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={intakeForm.customerName}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, customerName: e.target.value })
                        }
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Business / Venture Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={intakeForm.companyName}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, companyName: e.target.value })
                        }
                        placeholder="e.g. Modern Print Solutions"
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Work / Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={intakeForm.email}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, email: e.target.value })
                        }
                        placeholder="manager@printingpress.com"
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Direct Phone (with country code) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={intakeForm.phone}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Planned Facility City &amp; Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={intakeForm.facilityLocation}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, facilityLocation: e.target.value })
                        }
                        placeholder="e.g. City, Country"
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0f172a] mb-1">
                        Target Daily Output Volume
                      </label>
                      <input
                        type="text"
                        value={intakeForm.targetOutput}
                        onChange={(e) =>
                          setIntakeForm({ ...intakeForm, targetOutput: e.target.value })
                        }
                        className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Printing Business Concept, Target Jobs &amp; Workspace Status
                    </label>
                    <textarea
                      rows={3}
                      value={intakeForm.message}
                      onChange={(e) =>
                        setIntakeForm({ ...intakeForm, message: e.target.value })
                      }
                      placeholder="Describe the primary print jobs you plan to handle (e.g. brochures, books, cartons), your current workspace status, and any questions about sheetfed offset printing machinery..."
                      className="w-full p-3 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={intakeForm.ndaRequested}
                      onChange={(e) =>
                        setIntakeForm({ ...intakeForm, ndaRequested: e.target.checked })
                      }
                      className="rounded border-slate-300 text-blue-600"
                    />
                    <span>Apply National Engineering Works confidentiality terms to this submission.</span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 bg-[#d97706] hover:bg-[#b45309] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {submitting
                        ? "SUBMITTING BRIEF..."
                        : "SUBMIT SIZING BRIEF & SCHEDULE ENGINEERING CALL"}
                    </span>
                  </button>

                  <div className="text-center text-[10px] font-mono-tech text-slate-500">
                    Confidential transmission • No unsolicited marketing • Assigned to a National Engineering Works Engineer
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS BY NEW BAKERY ENTREPRENEURS */}
      <section className="bg-[#eef4fc] py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              // CLARITY &amp; PROTOCOL
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Frequently Asked Questions by New Printing
              <br />
              Business Owners
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Common queries regarding pressroom setup, machinery selection, installation guidance, and support from National Engineering Works.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200/90 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  How do I get started choosing machinery for a new printing business?
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                Begin by identifying your primary printing applications, target run sizes, and available workspace. Book a free consultation or send an enquiry, and our engineering team will guide you toward suitable sheetfed offset printing machinery for your stage.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200/90 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  What printing applications can sheetfed offset printing machines handle?
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                Sheetfed offset printing machines are widely used for commercial brochures, flyers, books, catalogs, corporate stationery, labels, and packaging cartons where consistent print quality and dependable sheet handling are essential.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200/90 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Does National Engineering Works provide pressroom layout and setup guidance?
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                Yes. Our team can discuss general machine placement, workspace clearance, and electrical setup requirements so you can prepare your pressroom smoothly before machine delivery.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200/90 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Are spare parts and technical support available after installation?
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                Yes. National Engineering Works supplies printing machine components and provides ongoing technical assistance to help keep your printing operations running reliably.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1-on-1 Free Session Booking Modal */}
      {isSessionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setIsSessionModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsSessionModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="p-2 bg-[#fef3c7] text-[#d97706] rounded-lg">
                <Calendar className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0f172a]">
                  Book 1–on–1 Session Free
                </h3>
                <span className="text-[11px] font-mono-tech text-emerald-600 font-semibold">
                  // ZERO OBLIGATION // 100% FREE CONSULTATION
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 mb-5 leading-relaxed">
              Speak directly with our printing machinery engineering team. We&apos;ll discuss your printing applications, workspace, and machinery requirements.
            </p>

            {sessionSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="font-extrabold text-sm">Session Booked Successfully!</div>
                <p className="text-xs text-emerald-700">
                  Your booking details have been stored securely in MongoDB. Our senior systems engineer will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookSessionSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={sessionForm.name}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, name: e.target.value })
                      }
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#d97706] focus:ring-1 focus:ring-[#d97706]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={sessionForm.phone}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, phone: e.target.value })
                      }
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#d97706] focus:ring-1 focus:ring-[#d97706]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={sessionForm.email}
                      onChange={(e) =>
                        setSessionForm({ ...sessionForm, email: e.target.value })
                      }
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#d97706] focus:ring-1 focus:ring-[#d97706]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmittingSession}
                    className="w-full bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>
                      {isSubmittingSession ? "Booking Session..." : "Confirm 1-on-1 Free Session"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StartBusinessPage;
