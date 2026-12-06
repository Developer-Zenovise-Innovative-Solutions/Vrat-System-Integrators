import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoIcon from "../assets/logo/logo-icon.png";
import { useCMS } from "../context/CMSContext";
import { useAuth } from "../context/AuthContext";
import { getWhatsAppUrl } from "../lib/whatsapp";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Shield,
  Layers,
  Camera,
  Cpu,
  Flame,
  Clock,
  Megaphone,
  PhoneCall,
  Network,
  LogOut,
  UserCheck
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { services, solutions, settings } = useCMS();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setSolutionsOpen(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  // Don't render public navbar if inside admin routes (admin layout has its own header)
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification / Contact Bar */}
      <div className="bg-slate-950 text-slate-300 text-[11px] py-1 px-4 sm:px-8 border-b border-slate-800/80 hidden sm:flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-slate-400">
            <Phone className="w-3 h-3 text-blue-400" />
            24×7 Hotline:{" "}
            <a
              href={getWhatsAppUrl(settings.emergencyHotline || settings.phone, "Hello VRAT System Integrators, I would like to inquire about:")}
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-blue-400 transition font-semibold"
            >
            {settings.emergencyHotline || settings.phone}
            </a>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">
            {settings.topBarOperationsText || "PAN India Operations • Surat (HQ) & Ankleshwar"}
          </span>
        </div>
        <div className="flex items-center gap-4">
          {settings.topBarSupportLabel && <Link to={settings.topBarSupportLink || "/support"} className="hover:text-white transition">{settings.topBarSupportLabel}</Link>}
          {settings.topBarDownloadsLabel && <Link to={settings.topBarDownloadsLink || "/downloads"} className="hover:text-white transition">{settings.topBarDownloadsLabel}</Link>}
          {settings.topBarCareersLabel && <Link to={settings.topBarCareersLink || "/careers"} className="hover:text-white transition">{settings.topBarCareersLabel}</Link>}
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className="bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-lg shadow-blue-900/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between min-h-18">
            {/* Brand Logo */}
            <Link to="/" className="flex h-18 items-center gap-3 group">
              <span className="flex h-14 w-56 items-center justify-center overflow-hidden px-2 py-1 sm:h-16 sm:w-64">
                <img
                  src={settings.headerLogoUrl || settings.logoUrl || logoIcon}
                  alt="VRAT System Integrators Logo"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                />
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/about")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                About Us
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  to="/services"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    location.pathname.startsWith("/services")
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  Services
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </Link>

                {servicesOpen && (
                  <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl shadow-slate-900/20 border border-slate-200 py-3 z-50 animate-fade-in">
                    <Link
                      to="/services"
                      className="block px-5 py-2 text-xs font-bold text-blue-600 hover:bg-blue-50 border-b border-slate-100 mb-1"
                    >
                      All 9 Core Services Overview →
                    </Link>
                    <div className="max-h-96 overflow-y-auto">
                      {services.map((s) => (
                        <Link
                          key={s.id}
                          to={`/services/${s.slug}`}
                          className="block px-5 py-2 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <Link
                  to="/solutions"
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    location.pathname.startsWith("/solutions") || location.pathname.startsWith("/industries")
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  Solutions
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${solutionsOpen ? "rotate-180" : ""}`} />
                </Link>

                {solutionsOpen && (
                  <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl shadow-slate-900/20 border border-slate-200 py-3 z-50 animate-fade-in">
                    <Link
                      to="/solutions"
                      className="block px-5 py-2 text-xs font-bold text-blue-600 hover:bg-blue-50 border-b border-slate-100 mb-1"
                    >
                      All Industry Sectors →
                    </Link>
                    <div className="max-h-96 overflow-y-auto">
                      {solutions.map((sol) => (
                        <Link
                          key={sol.id}
                          to={`/solutions/${sol.slug}`}
                          className="block px-5 py-2 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition"
                        >
                          {sol.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/products"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/products")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Products
              </Link>
              <Link
                to="/projects"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/projects")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Projects
              </Link>
              <Link
                to="/gallery"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/gallery")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Gallery
              </Link>
              <Link
                to="/blog"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/blog")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive("/contact")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Right Action Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-md shadow-blue-600/30 hover:scale-105 transform duration-200"
              >
                Request Free Survey
              </Link>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="flex items-center gap-2 xl:hidden">
              <Link
                to="/admin"
                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center gap-1"
              >
                <Shield className="w-3 h-3" /> Admin
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`p-2 rounded-xl transition ${
                  "text-slate-700 hover:bg-slate-100"
                }`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="p-4 space-y-1">
              <Link to="/" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Home</Link>
              <Link to="/about" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">About Us</Link>
              <Link to="/services" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">All Services</Link>
              <Link to="/solutions" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Industry Solutions</Link>
              <Link to="/products" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Products Catalog</Link>
              <Link to="/projects" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Projects & Case Studies</Link>
              <Link to="/gallery" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Project Gallery</Link>
              <Link to="/downloads" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Download Center</Link>
              <Link to="/blog" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Blog & Insights</Link>
              <Link to="/careers" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Careers</Link>
              <Link to="/faq" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">FAQ & Knowledge Base</Link>
              <Link to="/support" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Customer Support</Link>
              <Link to="/contact" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600">Contact Us</Link>
              
              <div className="pt-4 space-y-2">
                <Link
                  to="/contact"
                  className="block w-full py-3 bg-blue-600 text-white text-center font-bold text-sm rounded-xl shadow-md"
                >
                  Request a Free Site Survey
                </Link>
                <Link
                  to="/admin"
                  className="block w-full py-2.5 bg-slate-900 text-white text-center font-semibold text-xs rounded-xl"
                >
                  Go to Admin Panel & CMS
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
