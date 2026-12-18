import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FileText,
  Phone,
  PhoneCall,
  CheckCircle2,
  Gauge,
  Droplets,
  Shield,
  Volume2,
  ArrowLeftRight,
  Minimize2,
  Cpu,
  Clock,
  Wrench,
  Send,
  MessageSquare,
  ArrowRight,
  Hash,
  Cog,
  Zap,
  Maximize2,
  Scale,
  Copy,
  Check,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import api from "../utils/api";

const COMPANY_PHONE = "+917023400611";
const COMPANY_PHONE_RAW = "+917023400611";

const MachineryDetailPage = () => {
  const { id } = useParams();
  const { machinery, openQuoteModal, submitQuotation, submitEnquiry, showToast } = useApp();

  const [item, setItem] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCallNow = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsCallActive(true);
    setIsCallModalOpen(true);
    if (showToast) {
      showToast(`Call active! Dialing National Engineering Works (${COMPANY_PHONE})...`, "success");
    }
    try {
      window.location.href = `tel:${COMPANY_PHONE_RAW}`;
    } catch (err) {
      console.warn("Could not initiate tel protocol:", err);
    }
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    setIsCallModalOpen(false);
    if (showToast) {
      showToast("Call ended.");
    }
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(COMPANY_PHONE);
    setCopiedPhone(true);
    if (showToast) {
      showToast("Company contact number copied to clipboard!");
    }
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const [rfqForm, setRfqForm] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    machineryModel: "",
    quantity: "1 Unit (Single Replacement / Pilot)",
    message: "",
    includeBimFiles: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    const loadItem = async () => {
      try {
        const normalizedId = decodeURIComponent(id || "").toLowerCase().trim();
        const foundLocal = machinery.find(
          (m) =>
            (m.modelCode && m.modelCode.toLowerCase().trim() === normalizedId) ||
            (m.homeCode && m.homeCode.toLowerCase().trim() === normalizedId) ||
            (m.slug && m.slug.toLowerCase().trim() === normalizedId) ||
            (m._id && String(m._id).toLowerCase().trim() === normalizedId)
        );
        if (foundLocal) {
          setItem(foundLocal);
          setActiveImage(foundLocal.detailMainImage || foundLocal.catalogImage);
          setRfqForm((prev) => ({
            ...prev,
            machineryModel: `${foundLocal.modelCode} - ${foundLocal.homeTitle || foundLocal.machineryName}`,
          }));
          setLoading(false);
          return;
        }

        setLoading(true);
        const res = await api.get(`/machinery/${id}`);
        if (res.data?.data) {
          const data = res.data.data;
          setItem(data);
          setActiveImage(data.detailMainImage || data.catalogImage);
          setRfqForm((prev) => ({
            ...prev,
            machineryModel: `${data.modelCode} - ${data.homeTitle || data.machineryName}`,
          }));
        }
      } catch (err) {
        console.warn("Detail fetch fallback:", err.message);
        if (machinery.length > 0) {
          setItem(machinery[0]);
          setActiveImage(machinery[0].detailMainImage || machinery[0].catalogImage);
        }
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id, machinery]);

  const currentMachine = item || machinery[0] || {
    modelCode: "AB-SM250S",
    machineryName: "Sheetfed Offset Printing Machine",
    detailTitle: "Sheetfed Offset Printing Machine",
    detailSubtitle:
      "Designed for professional printing operations, our sheetfed offset printing machinery focuses on precision, efficient sheet handling, and dependable production performance.",
    detailMainImage: "/images/detail-main.png",
    keySpecsGrid: [
      { label: "MACHINE TYPE", value: "Offset", unit: "Sheetfed", sub: "Industrial printing press" },
      { label: "CONSTRUCTION", value: "Heavy", unit: "Duty", sub: "Rigid structural frame" },
      { label: "SHEET HANDLING", value: "Aligned", unit: "Feed", sub: "Precision registration" },
      { label: "MANUFACTURER", value: "NEW", unit: "OEM", sub: "National Engineering Works" },
    ],
    featurePills: [
      "SHEETFED OFFSET PRINTING",
      "PRECISION REGISTRATION",
      "RIGID INDUSTRIAL FRAME",
      "EFFICIENT SHEET HANDLING",
    ],
    specifications: [],
  };

  const thumbnails =
    currentMachine.images && currentMachine.images.length > 0
      ? currentMachine.images.slice(0, 4)
      : [
        currentMachine.detailMainImage ||
        currentMachine.catalogImage ||
        "/images/detail-thumb-1.png",
      ];

  const handleRfqSubmit = async (e) => {
    e.preventDefault();
    if (!rfqForm.customerName.trim() || !rfqForm.email.trim()) {
      showToast("Please fill in your Full Name and Corporate Business Email.", "error");
      return;
    }
    try {
      setSubmitting(true);
      const submitFn = submitQuotation || submitEnquiry;
      await submitFn({
        ...rfqForm,
        enquiryType: "Official Machinery RFQ",
      });
      showToast("Official Machinery Quotation request submitted! CAD drawings and bid pack will be dispatched within 24 hours.");
      setRfqForm((prev) => ({
        ...prev,
        customerName: "",
        companyName: "",
        email: "",
        phone: "",
        message: "",
      }));
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to submit quotation request.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#eef4fc]">
      {/* 1. TOP PRODUCT HERO & GALLERY */}
      <section className="py-10 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 items-start">
            {/* Left Column: Main Image + 4 Thumbnails */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-200 h-[380px] sm:h-[460px]">
                <img
                  src={activeImage || currentMachine.detailMainImage || "/images/detail-main.png"}
                  alt={currentMachine.detailTitle || currentMachine.machineryName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-4 gap-3">
                {thumbnails.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(thumb)}
                    className={`rounded-lg overflow-hidden border-2 h-24 cursor-pointer transition-all ${activeImage === thumb
                      ? "border-[#d97706] shadow-sm"
                      : "border-slate-200 hover:border-slate-400"
                      }`}
                  >
                    <img
                      src={thumb}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Machine Summary, 2x2 Key Specs, Pills & CTA Box */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="inline-block bg-[#0d1829] text-white text-[11px] font-mono-tech font-semibold px-3 py-1 rounded-xs">
                  MODEL: {currentMachine.modelCode}
                </span>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-3 leading-tight">
                  {currentMachine.detailTitle || currentMachine.machineryName}
                </h1>

                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mt-3">
                  {currentMachine.detailSubtitle || currentMachine.description}
                </p>
              </div>

              {/* 2x2 Key Specs Grid */}
              <div className="bg-white rounded-xl p-4 border border-slate-200/80 grid grid-cols-2 gap-3">
                {(currentMachine.keySpecsGrid || []).map((spec, i) => (
                  <div key={i} className="bg-[#eff5fc] rounded-lg p-3.5">
                    <div className="text-[10px] font-mono-tech text-[#334e68] uppercase font-bold">
                      {spec.label}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                        {spec.value}
                      </span>
                      <span className="text-xs font-mono-tech text-slate-700 font-semibold">
                        {spec.unit}
                      </span>
                    </div>
                    <div className="text-[10.5px] font-mono-tech text-slate-500 mt-0.5">
                      {spec.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-2">
                {(currentMachine.featurePills || []).map((pill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 bg-[#dce8f8] text-[#0f172a] text-[10px] font-mono-tech font-bold px-3 py-1.5 rounded"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#334e68]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              {/* Enterprise Pricing Tier Box */}
              <div className="bg-[#e3edf9] rounded-xl p-5 border border-blue-200/70 space-y-3">
                <div className="text-xs font-bold text-[#0f172a]">
                  Enterprise Pricing Tier:
                </div>

                <button
                  type="button"
                  onClick={() => openQuoteModal(currentMachine)}
                  className="w-full h-12 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>REQUEST OFFICIAL QUOTATION (RFQ)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCallNow}
                  className={`w-full h-11 font-mono-tech font-semibold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 transition-all cursor-pointer ${isCallActive
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md ring-2 ring-emerald-400 ring-offset-2 animate-pulse"
                    : "bg-[#486581] hover:bg-[#334e68] text-white"
                    }`}
                >
                  {isCallActive ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-white animate-ping mr-0.5"></span>
                      <PhoneCall className="w-4 h-4 text-white" />
                      <span>CALL ACTIVE • {COMPANY_PHONE}</span>
                    </>
                  ) : (
                    <>
                      <Phone className="w-3.5 h-3.5" />
                      <span>CALL NOW</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DETAILED TECHNICAL INFORMATION TABLE */}
      <section className="bg-white py-14 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
            ENGINEERING SPECIFICATION ARCHITECTURE
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1 mb-6">
            Technical Specifications
          </h2>

          <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-2xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0d1829] text-white text-[11px] font-mono-tech uppercase tracking-wider">
                  <th className="py-3.5 px-5 w-1/4">MACHINERY PARAMETER</th>
                  <th className="py-3.5 px-5 w-2/5">STANDARD FACTORY SPECIFICATION</th>
                  <th className="py-3.5 px-5 text-right">ENGINEERING NOTES / TOLERANCES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {(currentMachine.specifications || []).map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#f4f8fd]"}
                  >
                    <td className="py-3.5 px-5 font-bold text-[#0f172a]">
                      <div className="flex items-center gap-2">
                        <Cog className="w-3.5 h-3.5 text-[#334e68] shrink-0" />
                        <span>{row.parameter}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 font-mono-tech font-semibold text-slate-800">
                      {row.value}
                    </td>
                    <td className="py-3.5 px-5 font-mono-tech text-slate-500 text-right">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. THERMAL FRICTION MITIGATION & CERTIFIED INDUSTRIAL APPLICATIONS */}
      <section className="bg-[#f8fafd] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
                  ENGINEERING OVERVIEW
                </div>
                <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
                  Engineered For Precision, Stability &amp;
                  <br />
                  Dependable Printing
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mt-3">
                  Designed for professional printing operations, our {currentMachine.modelCode} printing machinery focuses on precision, efficient sheet handling, and dependable production performance. Built with a rigid industrial structure and carefully aligned mechanical assemblies to support consistent print quality.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#eef4fc] rounded-xl p-5 border border-blue-100">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0f172a]">
                    <Gauge className="w-4 h-4 text-[#334e68]" />
                    <span>Smooth Sheet Feeding</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Carefully engineered sheet feeding and alignment mechanisms help maintain steady, accurate sheet transfer during every print run.
                  </p>
                </div>

                <div className="bg-[#eef4fc] rounded-xl p-5 border border-blue-100">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0f172a]">
                    <Droplets className="w-4 h-4 text-[#334e68]" />
                    <span>Consistent Ink Distribution</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Balanced roller geometry and precision cylinder contact support uniform coverage and clean impression quality across sheets.
                  </p>
                </div>

                <div className="bg-[#eef4fc] rounded-xl p-5 border border-blue-100">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0f172a]">
                    <Shield className="w-4 h-4 text-[#334e68]" />
                    <span>Durable Mechanical Build</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Precision-machined bearings, gears, and hardened components engineered for reliable, long-term commercial pressroom service.
                  </p>
                </div>

                <div className="bg-[#eef4fc] rounded-xl p-5 border border-blue-100">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0f172a]">
                    <Volume2 className="w-4 h-4 text-[#334e68]" />
                    <span>Stable Drive Transmission</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Industrial drive transmission designed for smooth motion, low vibration, and dependable operation throughout daily shifts.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Dark Navy Industrial Applications Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0d1829] text-white rounded-xl p-7 shadow-xl border border-slate-800 space-y-5">
                <div>
                  <div className="text-[10.5px] font-mono-tech text-[#f59e0b] uppercase tracking-widest font-semibold">
                    • PRINTING APPLICATIONS
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    Industrial Printing Applications
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1.5">
                    Well suited for commercial printing presses and industrial production facilities serving diverse printing requirements:
                  </p>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Commercial Brochures &amp; Flyers</div>
                      <div className="text-slate-400 mt-0.5">
                        Crisp, reliable sheetfed offset printing for everyday commercial marketing and business materials.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Books &amp; Publications</div>
                      <div className="text-slate-400 mt-0.5">
                        Consistent impression quality and efficient sheet handling for catalogs, booklets, and publications.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Packaging &amp; Cartons</div>
                      <div className="text-slate-400 mt-0.5">
                        Dependable sheet registration supporting folding cartons and printed paperboard packaging.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Corporate Stationery &amp; Forms</div>
                      <div className="text-slate-400 mt-0.5">
                        Accurate alignment and smooth delivery for letterheads, manuals, and general office print runs.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Labels &amp; Specialty Paper</div>
                      <div className="text-slate-400 mt-0.5">
                        Versatile press performance for paper label printing and customized commercial print jobs.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono-tech">
                  <span className="text-slate-400">QUALITY STANDARD:</span>
                  <span className="text-[#f59e0b] font-semibold">
                    NATIONAL ENGINEERING WORKS QA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MACHINERY HIGHLIGHTS & HEAVY-DUTY STRUCTURAL FEATURES */}
      <section className="bg-[#eef4fc] py-16 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
              BUILT FOR ZERO UNPLANNED DOWNTIME
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 leading-tight">
              Machinery Highlights &amp; Heavy–Duty Structural
              <br />
              Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                  <ArrowLeftRight className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Precision Cylinder Alignment
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Accurately machined and aligned cylinders support uniform impression pressure and consistent registration across every printed sheet.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10.5px] font-mono-tech text-[#334e68] font-semibold">
                Consistent Print Quality
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Minimize2 className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Rigid Structural Chassis
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Heavy-duty structural framing absorbs operational vibration to protect moving assemblies and maintain stable press accuracy.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10.5px] font-mono-tech text-[#334e68] font-semibold">
                Industrial-Grade Build
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Volume2 className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Smooth Drive System
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Dependable gear and drive transmission engineered for quiet, steady motion and straightforward routine maintenance access.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10.5px] font-mono-tech text-[#334e68] font-semibold">
                Low-Maintenance Design
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-[#dce8f8] flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5 text-[#334e68]" />
                </div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Protected Electrical Controls
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Enclosed industrial control panel engineered for operator convenience, electrical safety, and reliable everyday pressroom use.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10.5px] font-mono-tech text-[#334e68] font-semibold">
                Operator-Friendly Panel
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REQUEST AN OFFICIAL MACHINERY QUOTATION (SPLIT CARD) */}
      <section className="py-16 bg-[#f8fafd] border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark Navy Panel */}
            <div className="lg:col-span-5 bg-[#0d1829] text-white p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="text-[11px] font-mono-tech text-[#f59e0b] uppercase tracking-widest font-semibold">
                  • DIRECT MANUFACTURER RFQ
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Request an Official
                  <br />
                  Machinery Quotation
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Connect with National Engineering Works to request product pricing, technical details, and machinery recommendations directly from our engineering team.
                </p>

                <div className="space-y-3 pt-2 text-xs text-slate-200">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#f59e0b] shrink-0" />
                    <span>Prompt Engineering Desk Response</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Wrench className="w-4 h-4 text-[#f59e0b] shrink-0" />
                    <span>Customized Machinery Solutions Available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Send className="w-4 h-4 text-[#f59e0b] shrink-0" />
                    <span>Direct Manufacturer Support &amp; Guidance</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 space-y-3">
                <div className="text-[10.5px] font-mono-tech text-slate-400 uppercase">
                  DIRECT ENQUIRIES OR SPARE PARTS?
                </div>
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Sales Desk:</span>
                  <span className="text-[#f59e0b] font-bold">+91 98765 43210</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Email:</span>
                  <span className="text-[#f59e0b] font-bold">info@nationalengineeringworks.com</span>
                </div>
                <a
                  href="https://wa.me/13125552253"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 w-full h-10 bg-[#10b981] hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP INSTANT DISPATCH</span>
                </a>
              </div>
            </div>

            {/* Right White Form Panel */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10">
              <form onSubmit={handleRfqSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Full Name &amp; Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={rfqForm.customerName}
                      onChange={(e) =>
                        setRfqForm({ ...rfqForm, customerName: e.target.value })
                      }
                      placeholder="e.g. Rajesh Sharma, Operations Manager"
                      className="w-full h-10 px-3 rounded border border-slate-200 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Printing Press / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={rfqForm.companyName}
                      onChange={(e) =>
                        setRfqForm({ ...rfqForm, companyName: e.target.value })
                      }
                      placeholder="e.g. Modern Print Solutions"
                      className="w-full h-10 px-3 rounded border border-slate-200 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Corporate Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={rfqForm.email}
                      onChange={(e) => setRfqForm({ ...rfqForm, email: e.target.value })}
                      placeholder="manager@printingpress.com"
                      className="w-full h-10 px-3 rounded border border-slate-200 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Corporate Direct Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={rfqForm.phone}
                      onChange={(e) => setRfqForm({ ...rfqForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full h-10 px-3 rounded border border-slate-200 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Selected Machinery Model
                    </label>
                    <input
                      type="text"
                      value={rfqForm.machineryModel}
                      onChange={(e) =>
                        setRfqForm({ ...rfqForm, machineryModel: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded bg-[#dce8f8] border border-blue-200 text-xs font-mono-tech font-bold text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1">
                      Estimated Required Quantity *
                    </label>
                    <select
                      value={rfqForm.quantity}
                      onChange={(e) =>
                        setRfqForm({ ...rfqForm, quantity: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded border border-slate-200 text-xs bg-white"
                    >
                      <option>1 Unit (Single Replacement / Pilot)</option>
                      <option>2 - 3 Units (Production Line Expansion)</option>
                      <option>4+ Units (Turnkey Industrial Plant)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0f172a] mb-1">
                    Printing Requirements &amp; Facility Notes
                  </label>
                  <textarea
                    rows={3}
                    value={rfqForm.message}
                    onChange={(e) => setRfqForm({ ...rfqForm, message: e.target.value })}
                    placeholder="Please share details about your printing applications, pressroom workspace, electrical setup, or specific machinery questions..."
                    className="w-full p-3 rounded border border-slate-200 text-xs focus:outline-none focus:border-[#d97706]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer max-w-xs">
                    <input
                      type="checkbox"
                      checked={rfqForm.includeBimFiles}
                      onChange={(e) =>
                        setRfqForm({ ...rfqForm, includeBimFiles: e.target.checked })
                      }
                      className="mt-0.5 rounded border-slate-300 text-blue-600"
                    />
                    <span>Include technical brochure and layout notes with my quotation</span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#d97706] hover:bg-[#b45309] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded shadow-md transition-colors cursor-pointer"
                  >
                    {submitting
                      ? "SUBMITTING RFQ..."
                      : "SUBMIT BUSINESS INQUIRY / REQUEST RFQ"}
                  </button>
                </div>

                <div className="text-[10px] font-mono-tech text-slate-400 pt-2">
                  * All client enquiries and project specifications are handled confidentially by National Engineering Works.
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPLEMENTARY INDUSTRIAL MACHINERY */}
      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest font-semibold">
                COMPLETE CONTINUOUS LINE ENGINEERING
              </div>
              <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1">
                Complementary Industrial Machinery
              </h2>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-[#334e68] hover:text-[#d97706]"
            >
              <span>View All Our Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {/* Comp 1 */}
            <div className="bg-[#eff5fc] rounded-xl overflow-hidden border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="relative h-52 bg-slate-100">
                  <img
                    src="/images/detail-comp-1.png"
                    alt="Printing Press Machinery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase font-semibold">
                    PRESS MACHINERY
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                    Printing Press Machinery
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Precision-engineered press equipment designed for dependable commercial printing and consistent output.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 pt-2 flex justify-end">
                <Link
                  to="/products/AB-DS650"
                  className="text-xs font-bold text-[#334e68] hover:text-[#d97706] inline-flex items-center gap-1"
                >
                  <span>View Machine Details &gt;</span>
                </Link>
              </div>
            </div>

            {/* Comp 2 */}
            <div className="bg-[#eff5fc] rounded-xl overflow-hidden border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="relative h-52 bg-slate-100">
                  <img
                    src="/images/detail-comp-2.png"
                    alt="Printing Machine Components"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase font-semibold">
                    COMPONENTS &amp; PARTS
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                    Printing Machine Components
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Durable rollers, cylinders, gears, and precision-machined spare parts built for long-lasting press performance.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 pt-2 flex justify-end">
                <Link
                  to="/products/AB-PF24"
                  className="text-xs font-bold text-[#334e68] hover:text-[#d97706] inline-flex items-center gap-1"
                >
                  <span>View Machine Details &gt;</span>
                </Link>
              </div>
            </div>

            {/* Comp 3 */}
            <div className="bg-[#eff5fc] rounded-xl overflow-hidden border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="relative h-52 bg-slate-100">
                  <img
                    src="/images/detail-comp-3.png"
                    alt="Customized Machinery Solutions"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <div className="text-[10.5px] font-mono-tech text-[#334e68] uppercase font-semibold">
                    CUSTOM ENGINEERING
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0f172a] mt-1">
                    Customized Machinery Solutions
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Tailored industrial printing machinery configurations and pressroom support engineered to match your requirements.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 pt-2 flex justify-end">
                <Link
                  to="/products/AB-BS450"
                  className="text-xs font-bold text-[#334e68] hover:text-[#d97706] inline-flex items-center gap-1"
                >
                  <span>View Machine Details &gt;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mobile Sticky Action Bar */}
      <div className="md:hidden fixed bottom-14 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 flex items-center gap-2.5 shadow-lg">
        <button
          type="button"
          onClick={handleCallNow}
          className={`flex-1 h-10 font-mono-tech font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${isCallActive
            ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md ring-2 ring-emerald-400 ring-offset-1"
            : "bg-[#486581] hover:bg-[#334e68] text-white"
            }`}
        >
          {isCallActive ? (
            <>
              <span className="w-2 h-2 rounded-full bg-white animate-ping mr-0.5"></span>
              <PhoneCall className="w-3.5 h-3.5 text-white" />
              <span>CALL ACTIVE</span>
            </>
          ) : (
            <>
              <Phone className="w-3.5 h-3.5" />
              <span>CALL NOW</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => openQuoteModal(currentMachine)}
          className="flex-1 h-10 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>GET QUOTE</span>
        </button>
      </div>

      {/* Call Now Modal Pop-up (Responsive for Mobile & Desktop) */}
      {isCallModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setIsCallModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0f172a] text-white p-5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCallActive
                  ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                  : "bg-[#d97706]/20 border border-[#d97706]/40 text-[#d97706]"
                  }`}>
                  {isCallActive ? <PhoneCall className="w-5 h-5 animate-pulse" /> : <Phone className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-extrabold tracking-tight">
                    {isCallActive ? "Call Active & Connecting" : "Company Contact Hotline"}
                  </h3>
                  <p className="text-[11px] font-mono-tech text-slate-400">
                    National Engineering Works (NEW)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCallModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Call Status Bar */}
            {isCallActive && (
              <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                  </span>
                  <span className="text-[11px] font-mono-tech font-bold text-emerald-800 tracking-wider uppercase">
                    CALL ACTIVE • DIALING SENIOR DESK
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleEndCall}
                  className="text-[10px] font-mono-tech font-bold uppercase text-red-600 hover:text-red-700 bg-red-100 hover:bg-red-200 px-2 py-0.5 rounded border border-red-300 transition-colors cursor-pointer"
                >
                  DISCONNECT
                </button>
              </div>
            )}

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <div className="text-center space-y-1">
                <span className="text-[10px] font-mono-tech uppercase font-bold text-[#334e68] tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200/60 inline-block">
                  24/7 Technical &amp; Sales Support
                </span>
                <p className="text-xs text-slate-600 mt-2">
                  {isCallActive
                    ? "Connecting you to senior machinery engineers for live quotation, factory layout, or technical specs."
                    : "Speak directly with our senior machinery engineers regarding pricing, plant integration, or custom tooling."}
                </p>
              </div>

              {/* Company Contact Display Card */}
              <div className={`border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-colors ${isCallActive
                ? "bg-emerald-50/70 border-emerald-300 shadow-xs"
                : "bg-[#f4f8fd] border-blue-200/80"
                }`}>
                <div className="text-[11px] font-mono-tech text-slate-500 font-semibold uppercase tracking-wider">
                  Company Contact Number
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono-tech text-[#0f172a] tracking-tight">
                  {COMPANY_PHONE}
                </div>
                <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {isCallActive ? "Call in progress • Lines connected" : "Lines active • Instant dispatch"}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                {/* 1-Click Copy Number Button */}
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className={`w-full h-12 rounded-xl font-mono-tech font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-sm cursor-pointer ${copiedPhone
                    ? "bg-emerald-600 text-white"
                    : "bg-[#0f172a] hover:bg-slate-800 text-white"
                    }`}
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>NUMBER COPIED TO CLIPBOARD!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>COPY COMPANY NUMBER</span>
                    </>
                  )}
                </button>

                {/* Quick Direct Call & WhatsApp Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${COMPANY_PHONE_RAW}`}
                    onClick={() => {
                      setIsCallActive(true);
                      if (showToast) showToast(`Dialing ${COMPANY_PHONE}...`, "success");
                    }}
                    className={`h-11 font-mono-tech font-semibold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${isCallActive
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm ring-1 ring-emerald-400"
                      : "bg-[#486581] hover:bg-[#334e68] text-white"
                      }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{isCallActive ? "REDIAL NOW" : "DIRECT CALL"}</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_PHONE_RAW.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 bg-[#25D366] hover:bg-[#20ba59] text-white font-mono-tech font-semibold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WHATSAPP</span>
                  </a>
                </div>
              </div>

              {/* Modal Footer note */}
              <div className="text-[11px] text-center text-slate-400 font-mono-tech">
                Available 24/7 • National Engineering Works
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MachineryDetailPage;
