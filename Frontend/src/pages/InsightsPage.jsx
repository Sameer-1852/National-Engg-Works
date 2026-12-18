import React, { useState, useMemo } from "react";
import {
  Search,
  ArrowRight,
  Bookmark,
  Clock,
  Download,
  FolderOpen,
  Bell,
  Check,
  Send,
  X,
  FileText,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const INSIGHT_CATEGORIES = [
  "ALL INSIGHTS",
  "PRINTING INDUSTRY NEWS",
  "MACHINERY GUIDES",
  "PRODUCT KNOWLEDGE",
  "MAINTENANCE TIPS",
  "PRINTING TECHNOLOGY",
  "BUSINESS INSIGHTS",
];

const ARCHIVE_ARTICLES = [
  {
    id: "SOP-OF-04",
    category: "MAINTENANCE TIPS",
    badgeColor: "bg-[#0d1829]",
    date: "SEP 28, 2024",
    readTime: "6 MIN",
    title: "Preventative Maintenance Checklist for Sheetfed Offset Printing Machines",
    summary:
      "Practical inspection schedules for feeder alignment, gripper bar maintenance, roller lubrication, and cylinder care to keep printing presses running reliably.",
    image: "/images/insight-1.png",
  },
  {
    id: "ROI-CALC-88",
    category: "PRINTING TECHNOLOGY",
    badgeColor: "bg-[#d97706]",
    date: "SEP 15, 2024",
    readTime: "10 MIN",
    title: "Evaluating Efficiency & Automation in Modern Printing Press Operations",
    summary:
      "An operational guide examining job setup repeatability, reduced sheet waste, consistent print quality, and productivity improvements across commercial pressrooms.",
    image: "/images/insight-2.png",
  },
  {
    id: "IND-REP-2025",
    category: "PRINTING INDUSTRY NEWS",
    badgeColor: "bg-[#0d1829]",
    date: "AUG 30, 2024",
    readTime: "7 MIN",
    title: "Commercial Printing Equipment Trends: Precision, Reliability, and Workflow Efficiency",
    summary:
      "How modern printing businesses are prioritizing dependable sheetfed offset printing presses, simplified maintenance access, and consistent registration control.",
    image: "/images/insight-3.png",
  },
  {
    id: "ENG-CYL-316",
    category: "PRODUCT KNOWLEDGE",
    badgeColor: "bg-[#0d1829]",
    date: "AUG 12, 2024",
    readTime: "5 MIN",
    title: "Understanding Core Components: Cylinders, Rollers, and Structural Frames",
    summary:
      "An overview of how precision-machined cylinders, balanced rollers, and rigid machine frames contribute to consistent print quality and long service life.",
    image: "/images/insight-4.png",
  },
  {
    id: "ENG-SH-120",
    category: "MACHINERY GUIDES",
    badgeColor: "bg-[#d97706]",
    date: "JUL 24, 2024",
    readTime: "9 MIN",
    title: "Efficient Sheet Handling: Minimizing Paper Waste in Offset Printing Presses",
    summary:
      "Engineering considerations for accurate feeder calibration, smooth sheet transfer, and stable delivery systems across varied paper stocks.",
    image: "/images/insight-5.png",
  },
  {
    id: "CAPEX-PLN-01",
    category: "BUSINESS INSIGHTS",
    badgeColor: "bg-[#0d1829]",
    date: "JUL 05, 2024",
    readTime: "11 MIN",
    title: "Scaling from a Small Print Shop to Industrial Production: A Practical Guide",
    summary:
      "Key planning stages when expanding printing press capacity, organizing pressroom floor layouts, and selecting reliable sheetfed offset machinery.",
    image: "/images/insight-6.png",
  },
];

const BLUEPRINTS = [
  {
    tag: "TECHNICAL GUIDE",
    title: "Sheetfed Offset Printing Machine Layout & Installation Overview",
    desc: "General pressroom spacing guidance, foundation considerations, and utility planning notes for installing sheetfed offset printing equipment.",
    formats: ["PDF", "GUIDE"],
    btnLabel: "DOWNLOAD TECHNICAL GUIDE",
  },
  {
    tag: "WHITE PAPER",
    title: "Improving Print Consistency & Pressroom Efficiency",
    desc: "Practical insights on maintaining registration accuracy, roller calibration, and scheduled preventative maintenance in commercial printing facilities.",
    formats: ["TECHNICAL", "OVERVIEW"],
    btnLabel: "DOWNLOAD WHITE PAPER",
  },
  {
    tag: "QUALITY & CARE",
    title: "Machine Maintenance & Inspection Checklist Dossier",
    desc: "Reference checklists for routine lubrication, mechanical inspection, safety verification, and long-term care of printing press machinery.",
    formats: ["CHECKLIST", "SOP"],
    btnLabel: "DOWNLOAD DOSSIER",
  },
];

const InsightsPage = () => {
  const { submitEnquiry, showToast } = useApp();

  const [selectedCategory, setSelectedCategory] = useState("ALL INSIGHTS");
  const [searchInput, setSearchInput] = useState("");
  const [activePage, setActivePage] = useState(1);
  const [activeArticleModal, setActiveArticleModal] = useState(null);

  const [bulletinEmail, setBulletinEmail] = useState("");
  const [bulletinInterest, setBulletinInterest] = useState(
    "Sheetfed Offset Printing Machines"
  );
  const [submitting, setSubmitting] = useState(false);

  const filteredArticles = useMemo(() => {
    return ARCHIVE_ARTICLES.filter((art) => {
      if (selectedCategory !== "ALL INSIGHTS" && art.category !== selectedCategory) {
        return false;
      }
      if (searchInput.trim()) {
        const q = searchInput.toLowerCase();
        return (
          art.title.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q) ||
          art.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, searchInput]);

  const handleDownloadBlueprint = (bp) => {
    showToast(`Downloading ${bp.title} (${bp.formats.join(", ")})...`);
  };

  const handleBulletinSubmit = async (e) => {
    e.preventDefault();
    if (!bulletinEmail.trim()) {
      showToast("Please enter your Corporate / Plant Email.", "error");
      return;
    }
    try {
      setSubmitting(true);
      await submitEnquiry({
        customerName: bulletinEmail.split("@")[0],
        email: bulletinEmail,
        enquiryType: "Technical Bulletin Subscription",
        engineeringDiscipline: bulletinInterest,
        message: `Subscribed to Monthly Technical Digest (${bulletinInterest})`,
      });
      showToast("Subscribed to the National Engineering Works Technical Bulletin!");
      setBulletinEmail("");
    } catch (err) {
      showToast("Failed to subscribe. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#f4f8fd]">
      {/* 1. HEADER & SEARCH */}
      <section className="bg-[#eef4fc] pt-8 pb-10 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono-tech text-slate-500 mb-5">
            <div className="flex items-center gap-2 text-[#334e68] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
              <span>NATIONAL ENGINEERING WORKS // KNOWLEDGE BASE</span>
            </div>
            <div className="flex items-center gap-3">
              <span>TECHNICAL RESOURCES</span>
              <span>/</span>
              <span>ENGINEERING GUIDES</span>
              <span>/</span>
              <span>NEW</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] uppercase tracking-tight">
                INSIGHTS &amp; RESOURCES
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                Engineering guides, printing machinery insights, maintenance best practices, and industrial production resources from National Engineering Works.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-2xs flex items-center">
                <Search className="w-4 h-4 text-slate-400 ml-2.5 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search articles, machinery guides"
                  className="w-full text-xs text-slate-800 focus:outline-none"
                />
                <button
                  type="button"
                  className="bg-[#0d1829] hover:bg-slate-800 text-white font-mono-tech font-bold text-[10.5px] uppercase px-4 py-2.5 rounded cursor-pointer"
                >
                  SEARCH
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-7">
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded text-[10.5px] font-mono-tech font-bold uppercase transition-colors cursor-pointer ${selectedCategory === cat
                  ? "bg-[#0d1829] text-white"
                  : "bg-white text-[#0f172a] border border-slate-200 hover:bg-slate-50"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FEATURED TECHNICAL GUIDE */}
      <section className="py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image */}
            <div className="lg:col-span-7 relative min-h-[340px] bg-slate-900">
              <img
                src="/images/insight-featured.png"
                alt="Precision Sheetfed Offset Printing Machine Engineering"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Text */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-[11px] font-mono-tech text-[#0f172a] uppercase font-bold tracking-wider">
                  MACHINERY GUIDES
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-2 leading-tight uppercase">
                  OPTIMIZING SHEET REGISTRATION AND CONSISTENCY IN SHEETFED OFFSET PRINTING
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-4">
                  An engineering overview exploring how precision cylinder alignment, stable sheet feeding, and consistent maintenance help commercial printing presses deliver dependable print quality and efficient production runs.
                </p>

                {/* Author Card */}
                <div className="mt-6 bg-[#eff5fc] rounded-lg p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#0d1829] text-white font-mono-tech font-bold text-xs flex items-center justify-center shrink-0">
                    NEW
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#0f172a]">
                      Engineering &amp; Technical Desk
                    </div>
                    <div className="text-[10.5px] font-mono-tech text-[#334e68]">
                      National Engineering Works
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveArticleModal({
                      id: "NEW-101",
                      category: "MACHINERY GUIDES",
                      title:
                        "OPTIMIZING SHEET REGISTRATION AND CONSISTENCY IN SHEETFED OFFSET PRINTING",
                      summary:
                        "Practical engineering overview covering feeder setup, cylinder and roller alignment, routine lubrication, and preventative inspection practices to maintain reliable print registration in sheetfed offset printing presses.",
                    })
                  }
                  className="flex-1 h-12 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>READ FULL ENGINEERING GUIDE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => showToast("Engineering guide bookmarked!")}
                  className="w-12 h-12 rounded bg-[#eff5fc] hover:bg-[#dce8f8] text-[#0f172a] flex items-center justify-center border border-blue-200/60 cursor-pointer"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING & OPERATIONS ARCHIVE */}
      <section className="py-10 border-b border-slate-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <div className="text-[11px] font-mono-tech text-[#334e68] uppercase tracking-widest">
              CURATED KNOWLEDGE
            </div>
            <h2 className="text-3xl font-extrabold text-[#0f172a] uppercase mt-1">
              ENGINEERING &amp; OPERATIONS ARCHIVE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200/90 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-slate-200">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between text-[10.5px] font-mono-tech text-slate-500">
                      <span>{art.date}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{art.readTime}</span>
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-[#0f172a] mt-2 leading-snug">
                      {art.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveArticleModal(art)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#d97706] hover:text-[#b45309] cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Row */}
          <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono-tech text-slate-500">
              SHOWING <strong className="text-[#0f172a]">{filteredArticles.length}</strong> OF{" "}
              <strong className="text-[#0f172a]">{ARCHIVE_ARTICLES.length}</strong> TECHNICAL ARTICLES
            </div>

            <div className="flex items-center gap-1.5 font-mono-tech text-xs">
              <button
                type="button"
                onClick={() => setActivePage(Math.max(1, activePage - 1))}
                className="px-3.5 py-2 rounded bg-[#dce8f8] text-[#0f172a] font-bold hover:bg-[#c8dbf5] cursor-pointer"
              >
                PREV PAGE
              </button>
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActivePage(p)}
                  className={`w-9 h-9 rounded font-bold cursor-pointer ${activePage === p
                    ? "bg-[#0d1829] text-white"
                    : "bg-[#dce8f8] text-[#0f172a] hover:bg-[#c8dbf5]"
                    }`}
                >
                  0{p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActivePage(Math.min(3, activePage + 1))}
                className="px-3.5 py-2 rounded bg-[#dce8f8] text-[#0f172a] font-bold hover:bg-[#c8dbf5] cursor-pointer"
              >
                NEXT PAGE
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* 5. STAY AHEAD OF BAKERY PROCESSING INNOVATIONS (DARK NAVY BULLETIN) */}
      <section className="bg-[#0d1829] py-16 text-white border-t border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#f59e0b] uppercase tracking-widest font-semibold">
                <Bell className="w-3.5 h-3.5" />
                <span>NATIONAL ENGINEERING WORKS // TECHNICAL DIGEST</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase leading-tight">
                STAY AHEAD IN PRINTING
                <br />
                MACHINERY INNOVATION
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Receive practical engineering insights, printing machinery maintenance tips, pressroom workflow guides, and product updates directly from National Engineering Works.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-[11px] font-mono-tech text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>NO SPAM GUARANTEE</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>100% TECHNICAL CONTENT</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#f59e0b]" />
                  <span>DIRECT CHIEF ENGINEER BULLETINS</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white text-[#0f172a] rounded-xl p-7 shadow-2xl">
                <form onSubmit={handleBulletinSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1.5">
                      Corporate / Plant Email
                    </label>
                    <input
                      type="email"
                      required
                      value={bulletinEmail}
                      onChange={(e) => setBulletinEmail(e.target.value)}
                      placeholder="manager@printingpress.com"
                      className="w-full h-11 px-3.5 rounded bg-[#eff5fc] border border-blue-100 text-xs focus:outline-none focus:border-[#d97706]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0f172a] mb-1.5">
                      Primary Area of Interest
                    </label>
                    <select
                      value={bulletinInterest}
                      onChange={(e) => setBulletinInterest(e.target.value)}
                      className="w-full h-11 px-3.5 rounded bg-[#eff5fc] border border-blue-100 text-xs font-semibold"
                    >
                      <option>Sheetfed Offset Printing Machines</option>
                      <option>Printing Press Machinery</option>
                      <option>Printing Machine Components</option>
                      <option>Customized Machinery Solutions</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-13 bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {submitting
                        ? "SUBSCRIBING..."
                        : "SUBSCRIBE TO TECHNICAL BULLETIN"}
                    </span>
                  </button>

                  <div className="text-center text-[10.5px] text-slate-500">
                    Strict enterprise privacy. Unsubscribe anytime via single-click token.
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Paper Reader Modal */}
      {activeArticleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4">
          <div className="bg-white max-w-2xl w-full rounded-xl shadow-2xl overflow-hidden border border-slate-200">
            <div className="bg-[#0d1829] px-6 py-4 flex items-center justify-between text-white">
              <span className="text-xs font-mono-tech text-[#f59e0b] font-bold">
                {activeArticleModal.category} // {activeArticleModal.id}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticleModal(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <h3 className="text-xl font-extrabold text-[#0f172a]">
                {activeArticleModal.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeArticleModal.summary}
              </p>
              <div className="bg-[#eff5fc] p-4 rounded-lg text-xs text-slate-700 space-y-2 font-mono-tech">
                <div>• Publisher: National Engineering Works (NEW)</div>
                <div>• Focus Area: Sheetfed Offset Printing Machinery</div>
                <div>• Engineering Contact: info@nationalengineeringworks.com</div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    showToast("Full PDF Engineering Guide downloaded!");
                    setActiveArticleModal(null);
                  }}
                  className="bg-[#d97706] text-white text-xs font-bold uppercase px-5 py-2.5 rounded cursor-pointer"
                >
                  Download PDF Whitepaper
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InsightsPage;
