import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Shield,
  Cpu,
  Clock,
  ArrowRight,
  Filter,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const MATRIX_TABS = [
  "All Equipment",
  "Sheetfed Offset Printing Machines",
  "Printing Press Machinery",
  "Sheet Handling Systems",
  "Printing Machine Components",
  "Customized Machinery Solutions",
];

const VISCOSITY_ROWS = [
  {
    color: "bg-[#d97706]",
    formulation: "Commercial Brochures & Flyers",
    hydration: "Light to Medium Paper",
    viscosity: "Clean ink coverage and consistent registration across runs",
    tool: "Sheetfed Offset Press with Precision Feeder Alignment",
    thermal: "Stable Roller Contact",
    system: "Sheetfed Offset Series",
  },
  {
    color: "bg-blue-500",
    formulation: "Books, Catalogs & Publications",
    hydration: "Text & Coated Stock",
    viscosity: "Uniform impression quality and smooth sheet delivery",
    tool: "Balanced Cylinder Assembly & Dependable Drive System",
    thermal: "Rigid Cast Frame",
    system: "Printing Press Machinery",
  },
  {
    color: "bg-emerald-500",
    formulation: "Packaging & Folding Cartons",
    hydration: "Heavy Paperboard",
    viscosity: "Accurate registration and strong impression pressure needed",
    tool: "Heavy-Duty Sheetfed Offset Press with Reinforced Frame",
    thermal: "Inspected Gear Train",
    system: "Industrial Offset Series",
  },
  {
    color: "bg-purple-500",
    formulation: "Corporate Stationery & Forms",
    hydration: "Standard Bond Paper",
    viscosity: "Efficient sheet feeding and reliable everyday repeatability",
    tool: "Precision Sheet Handling & Gripper Mechanism",
    thermal: "Low-Vibration Base",
    system: "Commercial Offset Press",
  },
  {
    color: "bg-amber-700",
    formulation: "Specialty Paper & Custom Jobs",
    hydration: "Varied Stock",
    viscosity: "Flexible adjustment for tailored commercial print requirements",
    tool: "Customized Machinery Setup & OEM Press Components",
    thermal: "Engineering Support",
    system: "Customized Solutions",
  },
];

const FAQS = [
  {
    q: "How do I choose the right sheetfed offset printing machine for my business?",
    a: "Start by reviewing your primary print applications (such as commercial brochures, books, stationery, or packaging cartons), typical run lengths, available pressroom floor space, and expected production growth. Our engineering team at National Engineering Works can help guide you toward a suitable configuration.",
  },
  {
    q: "What makes sheetfed offset printing machines reliable for commercial printing?",
    a: "Sheetfed offset printing machines are engineered around rigid structural frames, precision-machined cylinders, balanced rollers, and accurate sheet feeding mechanisms. This combination supports consistent print quality, efficient sheet handling, and dependable everyday pressroom performance.",
  },
  {
    q: "Does National Engineering Works provide customized machinery solutions?",
    a: "Yes. In addition to our standard printing machinery and sheetfed offset printing machines, we work with printing businesses to discuss customized machinery solutions and press components tailored to specific industrial production requirements.",
  },
  {
    q: "How can I request technical specifications or a quotation for a machine?",
    a: "You can click the Request a Quote button anywhere on the website, visit our Contact page, or open any machine's detail page to submit an enquiry. Our engineering team will share relevant technical details and pricing information directly with you.",
  },
];

const FindMachineryPage = () => {
  const { machinery } = useApp();

  const [activeTab, setActiveTab] = useState("All Equipment");
  const [hydrationFilter, setHydrationFilter] = useState("All Printing Applications");
  const [throughputFilter, setThroughputFilter] = useState("All Production Scales");
  const [automationFilter, setAutomationFilter] = useState("All Machinery Types");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const matrixItems = useMemo(() => {
    const base =
      machinery.filter((m) => m.featuredOnMatrix).length >= 6
        ? machinery.filter((m) => m.featuredOnMatrix)
        : machinery;

    return base.filter((item) => {
      if (activeTab !== "All Equipment" && item.matrixCategory !== activeTab) {
        return false;
      }
      if (
        hydrationFilter !== "All Printing Applications" &&
        !(item.hydrationProfile || "").toLowerCase().includes(hydrationFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        throughputFilter !== "All Production Scales" &&
        !(item.throughputTier || "").toLowerCase().includes(throughputFilter.toLowerCase())
      ) {
        return false;
      }
      if (
        automationFilter !== "All Machinery Types" &&
        !(item.automationTier || "").toLowerCase().includes(automationFilter.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [machinery, activeTab, hydrationFilter, throughputFilter, automationFilter]);

  return (
    <div className="w-full bg-[#f4f8fd]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#eef4fc] border-b border-slate-200/80 py-3">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 text-xs font-mono-tech text-slate-500 flex items-center gap-1.5">
          <Link to="/" className="hover:text-slate-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#334e68]">Solutions</span>
          <span>/</span>
          <span className="text-slate-900 font-bold">
            Find the Right Printing Machinery
          </span>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="bg-white py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#eff5fc] border border-blue-200 px-3 py-1 rounded text-[10.5px] font-mono-tech text-[#0f172a] font-bold">
                <span>• DIRECT ENGINEERING RECONCILIATION ENGINE</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0f172a] leading-[1.13]">
                Find the Right Printing
                <br />
                Machinery
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Explore sheetfed offset printing machines, printing press machinery, and customized solutions suited to your printing workflow, operational needs, and industrial production requirements.
              </p>

              <div className="pt-2">
                <a
                  href="#matching-matrix"
                  className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded shadow-sm transition-colors"
                >
                  <span>EXPLORE MACHINERY</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right 5 Cols: FAT Runoff Readiness Dark Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0d1829] text-white rounded-xl p-6 sm:p-7 shadow-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-[11px] font-mono-tech text-[#f59e0b] uppercase font-bold">
                    SELECTION HIGHLIGHTS
                  </span>
                  <span className="bg-slate-800 border border-slate-700 text-slate-300 text-[9.5px] font-mono-tech px-2.5 py-0.5 rounded">
                    NEW OEM
                  </span>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech font-bold text-white">
                        Precision Engineering
                      </div>
                      <div className="text-slate-400 mt-0.5">
                        Designed for accurate registration and consistent print output
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shield className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech font-bold text-white">
                        Durable Industrial Build
                      </div>
                      <div className="text-slate-400 mt-0.5">
                        Rigid structural frames and quality-checked assemblies
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Cpu className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech font-bold text-white">
                        Operator-Friendly Controls
                      </div>
                      <div className="text-slate-400 mt-0.5">
                        Practical pressroom layouts built for efficient operation
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech font-bold text-white">
                        Direct Engineering Support
                      </div>
                      <div className="text-slate-400 mt-0.5">
                        Guidance from National Engineering Works before and after delivery
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            <div className="bg-[#f8fafd] rounded-xl p-5 border border-slate-200/80">
              <div className="text-[10px] font-mono-tech text-[#334e68] uppercase">
                CORE PRODUCT
              </div>
              <div className="text-2xl font-extrabold text-[#0f172a] mt-1">
                Sheetfed Offset
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Precision printing press machinery
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-5 border border-slate-200/80">
              <div className="text-[10px] font-mono-tech text-[#334e68] uppercase">
                QUALITY FOCUS
              </div>
              <div className="text-2xl font-extrabold text-[#0f172a] mt-1">
                Inspected
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Quality-checked mechanical assemblies
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-5 border border-slate-200/80">
              <div className="text-[10px] font-mono-tech text-[#334e68] uppercase">
                PERFORMANCE
              </div>
              <div className="text-2xl font-extrabold text-[#0f172a] mt-1">
                Dependable
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Efficient sheet handling &amp; consistency
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-5 border border-slate-200/80">
              <div className="text-[10px] font-mono-tech text-[#334e68] uppercase">
                SUPPORT
              </div>
              <div className="text-2xl font-extrabold text-[#0f172a] mt-1">
                Direct OEM
              </div>
              <div className="text-xs text-slate-500 mt-1">
                National Engineering Works (NEW)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE EQUIPMENT MATCHING MATRIX */}
      <section id="matching-matrix" className="bg-[#eef4fc] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
                // SPECIFICATION FILTER ENGINE
              </div>
              <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
                Interactive Equipment Matching Matrix
              </h2>
            </div>

            <div className="text-xs font-mono-tech text-slate-600 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#d97706]" />
              <span>
                Showing: <strong className="text-[#0f172a]">{matrixItems.length} Machines</strong> configured to current criteria
              </span>
            </div>
          </div>

          {/* Filter Control Box */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-2xs space-y-5 mb-10">
            <div>
              <div className="text-[10px] font-mono-tech text-[#334e68] uppercase font-bold mb-2.5">
                1. EQUIPMENT CATEGORY
              </div>
              <div className="flex flex-wrap gap-2">
                {MATRIX_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-2 rounded text-xs font-mono-tech font-bold transition-colors cursor-pointer ${
                      activeTab === tab
                        ? "bg-[#0d1829] text-white"
                        : "bg-[#dce8f8] text-[#0f172a] hover:bg-[#c8dbf5]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[10px] font-mono-tech text-[#334e68] uppercase font-bold mb-1.5">
                  2. PRINTING APPLICATION
                </label>
                <select
                  value={hydrationFilter}
                  onChange={(e) => setHydrationFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs font-medium text-[#0f172a]"
                >
                  <option>All Printing Applications</option>
                  <option value="Commercial">Commercial Printing</option>
                  <option value="Packaging">Packaging &amp; Cartons</option>
                  <option value="Publication">Books &amp; Publications</option>
                  <option value="Custom">Custom &amp; Specialty Print</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono-tech text-[#334e68] uppercase font-bold mb-1.5">
                  3. PRODUCTION SCALE
                </label>
                <select
                  value={throughputFilter}
                  onChange={(e) => setThroughputFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs font-medium text-[#0f172a]"
                >
                  <option>All Production Scales</option>
                  <option value="Small">Small Scale Pressroom</option>
                  <option value="Medium">Medium Commercial Press</option>
                  <option value="Industrial">Industrial Printing Plant</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono-tech text-[#334e68] uppercase font-bold mb-1.5">
                  4. MACHINERY TYPE
                </label>
                <select
                  value={automationFilter}
                  onChange={(e) => setAutomationFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded bg-[#eff5fc] border border-blue-100 text-xs font-medium text-[#0f172a]"
                >
                  <option>All Machinery Types</option>
                  <option value="Offset">Sheetfed Offset Press</option>
                  <option value="Press">Printing Press Machinery</option>
                  <option value="Component">Machine Components</option>
                </select>
              </div>
            </div>
          </div>

          {/* 3x2 Machinery Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {matrixItems.map((item) => (
              <div
                key={item._id || item.modelCode}
                className="bg-white rounded-xl overflow-hidden border border-slate-200/90 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with 3 Header Badges */}
                  <div className="bg-[#dce8f8] p-3 relative">
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <div className="flex items-center gap-1">
                        <span className="bg-[#0d1829] text-white text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded-xs">
                          {item.modelCode}
                        </span>
                        {item.matrixBadgeMid && (
                          <span
                            className={`text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded-xs ${
                              item.matrixBadgeMid.includes("HIGH") ||
                              item.matrixBadgeMid.includes("FERMENTATION")
                                ? "bg-[#d97706] text-white"
                                : "bg-[#c8dbf5] text-[#0f172a]"
                            }`}
                          >
                            {item.matrixBadgeMid}
                          </span>
                        )}
                      </div>
                      {item.matrixBadgeRight && (
                        <span className="bg-white text-[#334e68] text-[9.5px] font-mono-tech font-bold px-2 py-0.5 rounded-xs">
                          {item.matrixBadgeRight}
                        </span>
                      )}
                    </div>

                    <div className="rounded-lg overflow-hidden h-44 bg-slate-100">
                      <img
                        src={item.matrixImage || item.catalogImage || "/images/find-mach-1.png"}
                        alt={item.matrixTitle || item.machineryName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pb-4">
                    <h3 className="text-lg font-extrabold text-[#0f172a] leading-snug">
                      {item.matrixTitle || `${item.modelCode} ${item.homeTitle || item.machineryName}`}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-2">
                      {item.detailSubtitle || item.description}
                    </p>

                    <div className="space-y-2 mt-4 text-xs text-slate-700">
                      {(item.matrixBullets && item.matrixBullets.length > 0
                        ? item.matrixBullets
                        : [
                            "Precision-engineered for efficient sheet handling",
                            "Rigid industrial-grade structural construction",
                          ]
                      ).map((b, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#334e68] shrink-0 mt-0.5" />
                          <span className="leading-snug">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/products/${item.modelCode}`}
                    className="block w-full text-center bg-[#dce8f8] hover:bg-[#c8dbf5] text-[#0f172a] font-mono-tech font-bold text-xs py-2.5 rounded transition-colors"
                  >
                    Machine Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FORMULATION VISCOSITY VS. MACHINERY SPECIFICATION MATRIX */}
      <section className="bg-[#f8fafd] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-8">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              // APPLICATION ALIGNMENT
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Printing Application vs. Machinery Selection
              <br />
              Guide
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Choosing the right printing press machinery depends on your substrate type, print consistency needs, and daily workflow. Use this general overview to explore suitable configurations:
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-xs bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0d1829] text-white text-[10.5px] font-mono-tech uppercase tracking-wider">
                  <th className="py-3.5 px-4">PRINT APPLICATION</th>
                  <th className="py-3.5 px-4">SUBSTRATE TYPE</th>
                  <th className="py-3.5 px-4">KEY REQUIREMENT</th>
                  <th className="py-3.5 px-4">ENGINEERING APPROACH</th>
                  <th className="py-3.5 px-4">BUILD FOCUS</th>
                  <th className="py-3.5 px-4">RECOMMENDED CATEGORY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {VISCOSITY_ROWS.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-4 px-4 font-bold text-[#0f172a]">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${row.color}`} />
                        <span>{row.formulation}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono-tech text-[#334e68] font-semibold">
                      {row.hydration}
                    </td>
                    <td className="py-4 px-4 text-slate-600">{row.viscosity}</td>
                    <td className="py-4 px-4 text-slate-600">{row.tool}</td>
                    <td className="py-4 px-4 font-mono-tech text-slate-700 font-medium">
                      {row.thermal}
                    </td>
                    <td className="py-4 px-4 font-mono-tech font-bold text-[#0f172a]">
                      {row.system}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ADDRESSED SIZING & INTEGRATION QUERIES */}
      <section className="bg-[#eef4fc] py-16">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              // MACHINERY PROCUREMENT INTELLIGENCE
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
              Frequently Addressed Sizing &amp; Integration Queries
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-[#0f172a]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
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

export default FindMachineryPage;
