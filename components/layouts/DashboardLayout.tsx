import { getPageTitle } from "@/config/pageTitles";
import { Bell, ChevronDown, ChevronRight, Sun } from "lucide-react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../navigation/Sidebar";
import { useSidebar } from "./SidebarContext";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  userType: "recruiter" | "talent" | "admin";
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title,
  userType,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { expanded } = useSidebar();

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname as string);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      setIsScrolled(scrollTop > 0);
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  // Check login status on mount (client-side)
  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    }
  }, []);

  const router = useRouter();

  const getBreadcrumbs = (pathname: string) => {
    const pathSegments = pathname.split("/").filter(Boolean);

    // Handle different route patterns
    if (pathname === "/") {
      return [];
    }

    // Handle dashboard routes
    if (pathname.startsWith("/dashboard/")) {
      const breadcrumbs = [];
      const userType = pathSegments[1]; // recruiter, talent, or admin
      const dashboardPath = `/dashboard/${userType}`;
      
      // Always start with Dashboard
      breadcrumbs.push({ href: dashboardPath, label: "Dashboard" });
      
      // If we're not on the main dashboard page, add subsequent segments
      if (pathname !== dashboardPath) {
        const remainingSegments = pathSegments.slice(2); // Everything after /dashboard/{userType}
        
        remainingSegments.forEach((segment, index) => {
          const href = dashboardPath + "/" + remainingSegments.slice(0, index + 1).join("/");
          let label = segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());
          
          // Handle special cases for better readability
          if (segment === "post-job") {
            label = "Post Job";
          } else if (segment === "job-details") {
            label = "Job Details";
          } else if (segment === "candidate-details") {
            label = "Candidate Details";
          }
          
          breadcrumbs.push({ href, label });
        });
      }
      
      return breadcrumbs;
    }

    // Default fallback for other routes
    const breadcrumbs = pathSegments.map((segment, index) => {
      const href = "/" + pathSegments.slice(0, index + 1).join("/");
      const label = segment
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());
      return { href, label };
    });
    return breadcrumbs;
  };

  return (
    <>
      <Head>
        <title>{title} - TopSkill</title>
      </Head>
      <div className="fixed top-0 mx-auto flex min-h-screen w-full bg-[url(/assets/bg-dashboard.webp)] bg-cover bg-center bg-no-repeat gap-2 pt-2 pr-2">
        <Sidebar userType={userType} />

        <div
          className={`flex h-[calc(100vh-8px)] flex-1 flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300 ${
            expanded ? "ml-58" : "ml-32"
          }`}
        >
          {/* TOP NAVBAR - sticky within main content */}
          <div
            className={`sticky top-0 z-10 flex items-center justify-between gap-4 rounded-t-2xl bg-[#FBFBFB] px-8 py-6 pr-4 transition-shadow duration-200 ${
              isScrolled ? "shadow-xl" : "shadow-none"
            }`}
          >
            <div>
              {pageTitle && (
                <p className="text-xl font-semibold">{pageTitle}</p>
              )}

              {/* breadcrumbs */}
              <div className="mt-1 flex gap-1 text-sm text-gray-500">
                {getBreadcrumbs(pathname || "").map((crumb, index, arr) => (
                  <span key={crumb.href} className="flex items-center gap-1">
                    {index > 0 && (
                      <span>
                        <ChevronRight size={16} />
                      </span>
                    )}
                    {index === arr.length - 1 ? (
                      <span className="font-medium text-gray-800">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="text-gray-600 hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="mr-2 cursor-pointer">
                <Sun />
              </div>
              <div className="mr-2 cursor-pointer">
                <Bell />
              </div>

              {/* If not logged in, show Join button. If logged in, show profile */}

              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F2F2F2]">
                  <Image
                    src="/assets/profile.png"
                    alt=""
                    width={40}
                    height={40}
                  />
                </span>
                <button className="text-md flex cursor-pointer items-center justify-center gap-2 rounded-full border-none px-3 py-1.5 font-medium outline-none hover:bg-[#F2F2F2]">
                  Jason Campbell
                  <ChevronDown />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable children area */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto scroll-smooth pt-4 pr-4 pb-8 pl-8"
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
