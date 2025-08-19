import { Briefcase, Menu, User, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import TopskillLogo from "../icons/TopskillLogo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "For Talent", href: "/talent" },
  { name: "For Recruiters", href: "/recruiter" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => router.pathname === href;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <TopskillLogo fill="#336AEA" width={120} height={44} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#336AEA]"
                    : "text-gray-700 hover:text-[#336AEA]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login/talent"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#336AEA] transition-colors duration-200"
            >
              <User size={16} />
              Talent Login
            </Link>
            <Link
              href="/login/recruiter"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#336AEA] transition-colors duration-200"
            >
              <Briefcase size={16} />
              Recruiter Login
            </Link>
            <Link
              href="/signup/talent"
              className="bg-[#336AEA] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#336AEA]/90 transition-colors duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-gray-700 hover:text-[#336AEA] transition-colors duration-200"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-[#336AEA] bg-[#336AEA]/10"
                      : "text-gray-700 hover:text-[#336AEA] hover:bg-gray-50"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="pt-4 space-y-2">
                <Link
                  href="/login/talent"
                  className="flex items-center gap-2 px-3 py-2 text-base font-medium text-gray-700 hover:text-[#336AEA] transition-colors duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  <User size={16} />
                  Talent Login
                </Link>
                <Link
                  href="/login/recruiter"
                  className="flex items-center gap-2 px-3 py-2 text-base font-medium text-gray-700 hover:text-[#336AEA] transition-colors duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  <Briefcase size={16} />
                  Recruiter Login
                </Link>
                <Link
                  href="/signup/talent"
                  className="block w-full text-center bg-[#336AEA] text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-[#336AEA]/90 transition-colors duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
