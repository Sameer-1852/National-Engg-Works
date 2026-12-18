import React from "react";
import { Link } from "react-router-dom";
import {
  Factory,
  Play,
  Globe,
  Clock,
  Ruler,
  Shield,
  Radio,
  CheckCircle2,
  Award,
  Lightbulb,
  Infinity as InfinityIcon,
  Handshake,
  RefreshCw,
  DollarSign,
  FileCheck,
  Headphones,
  MessageSquare,
  Phone,
  Mail,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const AboutPage = () => {
  const { openQuoteModal } = useApp();

  return (
    <div className="w-full bg-[#f8fafd]">
      {/* Sub-header Bar */}
      <div className="bg-[#eef4fc] border-b border-slate-200/80 py-2.5">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono-tech">
          <div className="text-slate-600">
            PLANT HQ / <strong className="text-[#0f172a]">COMPANY PROFILE &amp; OVERVIEW</strong>
          </div>
          <div className="flex items-center gap-3 text-slate-600">
            <span className="text-[#334e68] font-semibold">NATIONAL ENGINEERING WORKS</span>
            <span>•</span>
            <span className="text-[#0f172a] font-semibold">
              INDUSTRIAL MACHINERY MANUFACTURING
            </span>
          </div>
        </div>
      </div>

      {/* 1. DARK NAVY HERO SECTION */}
      <section className="bg-[#0d1829] text-white py-14 lg:py-18 border-b border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block bg-slate-800 border border-slate-700 text-[#f59e0b] text-[10.5px] font-mono-tech font-bold px-3 py-1 rounded-xs uppercase">
                • INDUSTRIAL MACHINERY MANUFACTURING
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-[1.12]">
                About National
                <br />
                Engineering Works
                <br />
                <span className="text-[#d97706]">(NEW)</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                National Engineering Works focuses on industrial machinery manufacturing, specializing in sheetfed offset printing machine solutions. We are committed to engineering reliability, manufacturing quality, and dependable printing technology.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider px-6 py-4 rounded shadow-sm transition-colors cursor-pointer"
                >
                  <Factory className="w-4 h-4" />
                  <span>REQUEST A QUOTE</span>
                </button>

                <a
                  href="#campus-capabilities"
                  className="inline-flex items-center gap-2 bg-slate-800/90 hover:bg-slate-700 text-white font-semibold text-xs px-6 py-4 rounded border border-slate-700 transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Explore Manufacturing Capabilities</span>
                </a>
              </div>
            </div>

            {/* Right 5 Cols: 3 Stacked Metric Cards */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="bg-[#162235] rounded-xl p-5 border border-slate-700/80">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-300 uppercase">
                  <span>CORE SPECIALIZATION</span>
                  <Globe className="w-4 h-4 text-[#f59e0b]" />
                </div>
                <div className="text-3xl font-extrabold text-white mt-1">Offset</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Sheetfed offset printing machines &amp; industrial press solutions
                </div>
              </div>

              <div className="bg-[#162235] rounded-xl p-5 border border-slate-700/80">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-300 uppercase">
                  <span>ENGINEERING FOCUS</span>
                  <Clock className="w-4 h-4 text-[#f59e0b]" />
                </div>
                <div className="text-3xl font-extrabold text-white mt-1">Precision</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Dependable production performance and consistent sheet handling
                </div>
              </div>

              <div className="bg-[#162235] rounded-xl p-5 border border-slate-700/80">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-300 uppercase">
                  <span>BUILD QUALITY</span>
                  <Ruler className="w-4 h-4 text-[#f59e0b]" />
                </div>
                <div className="text-3xl font-extrabold text-white mt-1">Industrial</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Robust construction engineered for modern printing operations
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FACTORY PANORAMA BANNER */}
      <section className="py-10 bg-[#f8fafd]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <img
              src="/images/about-banner.png"
              alt="National Engineering Works Industrial Printing Machinery Manufacturing"
              className="w-full h-auto object-cover block"
            />
          </div>
        </div>
      </section>

      {/* 3. CHAPTER 01 • OUR ORIGIN */}
      <section className="py-14 bg-white border-y border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 6 Cols */}
            <div className="lg:col-span-6 space-y-5">
              <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
                • CHAPTER 01 • OUR ORIGIN
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] leading-tight">
                Dedicated to Precision
                <br />
                Mechanical &amp; Printing
                <br />
                Engineering
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                National Engineering Works (NEW) focuses on industrial machinery manufacturing with a strong specialization in sheetfed offset printing machines. Our goal is to build dependable, precision-engineered printing equipment that supports commercial and industrial printing businesses in achieving consistent output and operational efficiency.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                By maintaining strict attention to machining accuracy, assembly alignment, structural rigidity, and component durability, we manufacture machinery designed for reliable everyday pressroom operation. From core sheetfed offset printing machines to press components and customized machinery solutions, every unit reflects our commitment to engineering quality.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-[#f4f8fd] rounded-lg p-3.5 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#0f172a]">OEM</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Direct Machinery Manufacturing
                  </div>
                </div>
                <div className="bg-[#f4f8fd] rounded-lg p-3.5 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#0f172a]">QA</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Quality-Checked Assemblies</div>
                </div>
                <div className="bg-[#f4f8fd] rounded-lg p-3.5 border border-slate-200/80">
                  <div className="text-xl font-extrabold text-[#d97706]">NEW</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Trusted Engineering Support
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Bento Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-slate-200 h-56">
                  <img
                    src="/images/about-cnc.png"
                    alt="Precision Machining"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#eff5fc] rounded-xl p-5 border border-blue-100">
                  <div className="text-[10px] font-mono-tech text-[#334e68] uppercase font-bold">
                    STRUCTURAL INTEGRITY
                  </div>
                  <div className="text-base font-extrabold text-[#0f172a] mt-1">
                    Industrial-Grade Materials
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Selected heavy-duty frames and precision-machined parts built for smooth, vibration-resistant printing.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-5">
                <div className="bg-[#1e2d42] text-white rounded-xl p-5">
                  <div className="text-[10px] font-mono-tech text-slate-300 uppercase font-bold">
                    CONTROL SYSTEMS
                  </div>
                  <div className="text-base font-extrabold text-white mt-1">
                    Operator-Focused Design
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Reliable electrical controls and ergonomic layouts built for straightforward pressroom operation.
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 h-56">
                  <img
                    src="/images/about-plc.png"
                    alt="PLC Control Assembly"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC ALIGNMENT — OUR ENGINEERING DIRECTIVE */}
      <section className="bg-[#dce8f8] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
              STRATEGIC ALIGNMENT
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
              Our Engineering Directive
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Clear principles that shape every blueprint, precision assembly, and quality inspection across our printing machinery manufacturing process.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Primary Mission */}
            <div className="bg-white rounded-xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-5">
              <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#334e68]" />
              </div>
              <div className="text-[10.5px] font-mono-tech text-[#d97706] uppercase font-bold">
                OUR MISSION
              </div>
              <h3 className="text-2xl font-extrabold text-[#0f172a] leading-snug">
                Operational Precision for Every
                <br />
                Print Run
              </h3>
              <p className="text-sm text-slate-600 italic leading-relaxed">
                “To provide reliable and efficient printing machinery through quality engineering and continuous improvement.”
              </p>
              <div className="space-y-2 pt-2 text-xs font-mono-tech text-[#0f172a]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                  <span>Consistent sheet handling and accurate print registration</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                  <span>Dependable manufacturing quality with responsive support</span>
                </div>
              </div>
            </div>

            {/* Future Horizon */}
            <div className="bg-[#0d1829] text-white rounded-xl p-8 sm:p-10 border border-slate-800 shadow-lg space-y-5">
              <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center">
                <Radio className="w-5 h-5 text-[#f59e0b]" />
              </div>
              <div className="text-[10.5px] font-mono-tech text-slate-400 uppercase font-bold">
                OUR VISION
              </div>
              <h3 className="text-2xl font-extrabold text-white leading-snug">
                Trusted Industrial Printing
                <br />
                Machinery
              </h3>
              <p className="text-sm text-slate-300 italic leading-relaxed">
                “To become a trusted name in printing machinery manufacturing through innovation, quality, and engineering excellence.”
              </p>
              <div className="space-y-2 pt-2 text-xs font-mono-tech text-slate-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                  <span>Continuous advancement in sheetfed offset press engineering</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                  <span>Long-term reliability for modern printing businesses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FIVE CORE PILLARS OF APEXBAKE */}
      <section className="bg-[#f4f8fd] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest">
                MANUFACTURING PRINCIPLES
              </div>
              <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
                Five Core Pillars of National Engineering Works
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                The engineering principles guiding our designers, machinists, assemblers, and support staff every day.
              </p>
            </div>
            <div className="text-[11px] font-mono-tech text-[#0f172a] font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
              <span>QUALITY-DRIVEN MANUFACTURING</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pillar 01 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Award className="w-4 h-4 text-[#0f172a]" />
                </div>
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  01 / INTEGRITY
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a] mt-1">
                  Uncompromising Quality
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Thorough material inspection, precision-machined assemblies, and dependable industrial components in every printing machine we manufacture.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">FOCUS:</span>
                <span className="font-bold text-[#0f172a]">Strict Quality Control</span>
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Lightbulb className="w-4 h-4 text-[#0f172a]" />
                </div>
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  02 / ADVANCEMENT
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a] mt-1">
                  Practical Innovation
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Focused engineering improvements in sheet feeding, registration stability, ink distribution, and operator ease of use across modern pressrooms.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">FOCUS:</span>
                <span className="font-bold text-[#0f172a]">Continuous Improvement</span>
              </div>
            </div>

            {/* Pillar 03 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <InfinityIcon className="w-4 h-4 text-[#0f172a]" />
                </div>
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  03 / ENDURANCE
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a] mt-1">
                  Industrial Reliability
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Every drive shaft, cylinder assembly, gear train, and structural frame is engineered for consistent and durable commercial printing performance.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">FOCUS:</span>
                <span className="font-bold text-[#0f172a]">Heavy-Duty Performance</span>
              </div>
            </div>

            {/* Pillar 04 */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Handshake className="w-4 h-4 text-[#0f172a]" />
                </div>
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  04 / PARTNERSHIP
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a] mt-1">
                  Customer Partnership
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  We work closely with printing businesses beyond the initial sale, offering direct technical guidance, responsive service, and component support.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-tech">
                <span className="text-slate-500">FOCUS:</span>
                <span className="font-bold text-[#0f172a]">Long-Term Support</span>
              </div>
            </div>

            {/* Pillar 05 (Spans 2 Columns) */}
            <div className="lg:col-span-2 bg-[#162235] text-white rounded-xl p-7 border border-slate-700 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-2.5">
                <div className="w-9 h-9 rounded bg-slate-800 flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-[#f59e0b]" />
                </div>
                <div className="text-[10px] font-mono-tech text-[#f59e0b] font-bold">
                  05 / EVOLUTION
                </div>
                <h3 className="text-xl font-extrabold text-white">
                  Continuous Engineering Improvement
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ongoing feedback from press operators and printing business owners guides our refinements in maintenance accessibility, job changeover ease, and operational consistency.
                </p>
              </div>
              <div className="md:col-span-5 bg-[#1e2d42] rounded-lg p-4 border border-slate-700/80 space-y-2 text-[11px] font-mono-tech">
                <div className="text-[#f59e0b] font-bold uppercase">
                  KEY PRIORITIES
                </div>
                <div className="text-slate-200">• Smooth Sheet Handling</div>
                <div className="text-slate-200">• Easy Maintenance Access</div>
                <div className="text-slate-200">• Ergonomic Operator Controls</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSIDE THE APEXBAKE MANUFACTURING CAMPUS */}
      <section id="campus-capabilities" className="bg-[#eef4fc] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              FACILITY TOUR &amp; CAPABILITIES
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Inside Our Manufacturing
              <br />
              Facility
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Our printing machinery is built from carefully selected raw materials through machining, assembly, and final inspection. Here is how precision is engineered into every National Engineering Works machine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl overflow-hidden border border-slate-200">
              <div className="h-44 bg-slate-100">
                <img
                  src="/images/about-bay-a.png"
                  alt="Precision Frame Cutting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  STAGE 01 • FABRICATION
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a] mt-1">
                  Precision Frame Machining
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Accurate cutting and machining of heavy-duty structural frames to maintain long-term machine rigidity and alignment.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-slate-200">
              <div className="h-44 bg-slate-100">
                <img
                  src="/images/about-bay-b.png"
                  alt="Structural Welding & Finishing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  STAGE 02 • FINISHING
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a] mt-1">
                  Component Fabrication
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Carefully finished mechanical assemblies, precision cylinders, and press components built for smooth pressroom operation.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-slate-200">
              <div className="h-44 bg-slate-100">
                <img
                  src="/images/about-bay-c.png"
                  alt="Assembly & Alignment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  STAGE 03 • ALIGNMENT
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a] mt-1">
                  Mechanical Balancing
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Careful balancing and alignment of rollers, cylinders, and rotating drive assemblies to support accurate sheet registration.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-slate-200">
              <div className="h-44 bg-slate-100">
                <img
                  src="/images/about-bay-d.png"
                  alt="Pre-Dispatch Inspection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">
                  STAGE 04 • INSPECTION
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a] mt-1">
                  Pre–Dispatch Testing
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Thorough mechanical and operational checks conducted before dispatch to verify dependable performance upon installation.
                </p>
              </div>
            </div>
          </div>

          {/* Standard Pre-Dispatch Inspection Protocol */}
          <div className="mt-8 bg-[#dce8f8] rounded-xl p-6 border border-blue-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-[10.5px] font-mono-tech font-bold">
              <div className="flex items-center gap-2 text-[#0f172a]">
                <CheckCircle2 className="w-4 h-4 text-[#d97706]" />
                <span>STANDARD PRE-DISPATCH QUALITY INSPECTION PROCESS</span>
              </div>
              <span className="text-slate-600">NATIONAL ENGINEERING WORKS QA</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">STEP 01</div>
                <div className="text-xs font-extrabold text-[#0f172a] mt-0.5">
                  Material Verification
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  Inspection of incoming industrial raw materials and structural steel grades before machining.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">STEP 02</div>
                <div className="text-xs font-extrabold text-[#0f172a] mt-0.5">
                  Dimensional Inspection
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  Verification of machined tolerances, cylinder alignment, and gear fitment during assembly.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">STEP 03</div>
                <div className="text-xs font-extrabold text-[#0f172a] mt-0.5">
                  Operational Trial Run
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  Testing of drive systems, sheet feeding mechanisms, and electrical controls prior to dispatch.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-[10px] font-mono-tech text-[#334e68] font-bold">STEP 04</div>
                <div className="text-xs font-extrabold text-[#0f172a] mt-0.5">
                  Final Dispatch Sign–Off
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  Final finishing inspection and protective industrial packaging for safe delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY GLOBAL PLANT DIRECTORS SPECIFY APEXBAKE */}
      <section className="bg-white py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-xl mb-10">
            <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              ENTERPRISE CREDIBILITY
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Why Printing Businesses Choose
              <br />
              National Engineering Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Practical manufacturing strengths designed to deliver reliable printing machinery, clear technical guidance, and dependable long-term value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#f8fafd] rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <DollarSign className="w-4 h-4 text-[#0f172a]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Direct–from–Manufacturer Value
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Communicate directly with the engineering and manufacturing team responsible for building and supporting your machinery.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 text-[10.5px] font-mono-tech text-[#334e68] font-bold">
                • Direct OEM Support Channel
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <FileCheck className="w-4 h-4 text-[#0f172a]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Precision Build Standards
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Every structural component and rotating assembly is machined and inspected to support stable, accurate printing production.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 text-[10.5px] font-mono-tech text-[#334e68] font-bold">
                • Quality-Checked Components
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4 text-[#0f172a]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Genuine Spare Parts Support
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Dependable access to essential replacement parts and printing machine components to keep your pressroom running smoothly.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 text-[10.5px] font-mono-tech text-[#334e68] font-bold">
                • Dedicated Parts Assistance
              </div>
            </div>

            <div className="bg-[#f8fafd] rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded bg-[#dce8f8] flex items-center justify-center mb-3">
                  <Headphones className="w-4 h-4 text-[#0f172a]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Technical &amp; Service Guidance
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Experienced engineering staff ready to assist with machinery selection, installation guidance, and ongoing maintenance queries.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 text-[10.5px] font-mono-tech text-[#334e68] font-bold">
                • Responsive Technical Desk
              </div>
            </div>
          </div>

          {/* Compliance Strip */}
          <div className="mt-10 bg-[#dce8f8] rounded-xl p-6 border border-blue-200">
            <div className="text-[10px] font-mono-tech text-[#334e68] uppercase font-bold">
              ENGINEERING &amp; QUALITY COMMITMENT
            </div>
            <div className="text-sm font-extrabold text-[#0f172a] mt-0.5 mb-3">
              Engineered for Dependable Industrial Printing Operations
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                "SHEETFED OFFSET PRINTING",
                "PRECISION MACHINING",
                "QUALITY INSPECTED ASSEMBLIES",
                "INDUSTRIAL SAFETY STANDARDS",
              ].map((cert) => (
                <span
                  key={cert}
                  className="bg-white text-[#0f172a] text-[10.5px] font-mono-tech font-bold px-3 py-1.5 rounded border border-slate-200 inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#334e68]" />
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM DARK NAVY CTA BANNER */}
      <section className="bg-[#0d1829] py-16 text-white text-center border-t border-slate-800">
        <div className="max-w-2xl mx-auto px-4 space-y-5">
          <span className="inline-block bg-slate-800 border border-slate-700 text-slate-200 text-[10px] font-mono-tech font-bold px-3 py-1 rounded">
            • ENGINEERING CONSULTATION • NO OBLIGATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Let’s Build a Stronger Printing Business
            <br />
            Together.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Whether starting a new printing setup, selecting a sheetfed offset printing machine, or upgrading your existing production line, our engineering team is ready to assist with your requirements.
          </p>

          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded shadow-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>CONTACT OUR ENGINEERING TEAM</span>
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono-tech text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Direct Desk: +91 98765 43210</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>info@nationalengineeringworks.com</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>National Engineering Works (NEW)</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
