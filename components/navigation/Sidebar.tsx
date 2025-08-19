import {
  Briefcase,
  CheckCircle,
  ClipboardList,
  CreditCard,
  FileText,
  Home,
  LogOut,
  PanelRightClose,
  PanelRightOpen,
  PhoneCall,
  Search,
  Settings,
  Star,
  TrendingUp,
  User,
  Users
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import TopskillLogo from "../icons/TopskillLogo";
import { useSidebar } from "../layouts/SidebarContext";

interface SidebarProps {
  userType: "recruiter" | "talent" | "admin";
}

interface MenuItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  category: string;
}

const Sidebar: React.FC<SidebarProps> = ({ userType }) => {
  const { expanded, setExpanded, mounted } = useSidebar();
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  // Check login status on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      setLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    }
  }, []);

  // Log out handler
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("isLoggedIn", "false");
      setLoggedIn(false);
      router.push("/");
    }
  };

  const getMenuItems = (): MenuItem[] => {
    switch (userType) {
      case "recruiter":
        return [
          {
            name: "Dashboard",
            href: "/dashboard/recruiter",
            icon: Home,
            category: "General",
          },
          {
            name: "Jobs",
            href: "/dashboard/recruiter/jobs",
            icon: FileText,
            category: "More",
          },
          {
            name: "Candidates",
            href: "/dashboard/recruiter/candidates",
            icon: Users,
            category: "More",
          },
          {
            name: "Shortlist",
            href: "/dashboard/recruiter/shortlist",
            icon: Star,
            category: "More",
          },
          {
            name: "Hired",
            href: "/dashboard/recruiter/hired",
            icon: CheckCircle,
            category: "More",
          },
          {
            name: "Transactions",
            href: "/dashboard/recruiter/transactions",
            icon: CreditCard,
            category: "More",
          },
          {
            name: "App Settings",
            href: "/dashboard/recruiter/settings",
            icon: Settings,
            category: "More",
          },
        ];
      case "talent":
        return [
          {
            name: "Dashboard",
            href: "/dashboard/talent",
            icon: Home,
            category: "General",
          },
          {
            name: "Job Search",
            href: "/dashboard/talent/jobs",
            icon: Search,
            category: "More",
          },
          {
            name: "Applications",
            href: "/dashboard/talent/applications",
            icon: ClipboardList,
            category: "More",
          },
          {
            name: "Skills",
            href: "/dashboard/talent/skills",
            icon: Briefcase,
            category: "More",
          },
          {
            name: "My Profile",
            href: "/dashboard/talent/profile",
            icon: User,
            category: "More",
          },
        ];
      case "admin":
        return [
          {
            name: "Dashboard",
            href: "/dashboard/admin",
            icon: Home,
            category: "General",
          },
          {
            name: "Users",
            href: "/dashboard/admin/users",
            icon: Users,
            category: "More",
          },
          {
            name: "Recruiters",
            href: "/dashboard/admin/recruiters",
            icon: Briefcase,
            category: "More",
          },
          {
            name: "Talents",
            href: "/dashboard/admin/talents",
            icon: User,
            category: "More",
          },
          {
            name: "Jobs",
            href: "/dashboard/admin/jobs",
            icon: FileText,
            category: "More",
          },
          {
            name: "Reports",
            href: "/dashboard/admin/reports",
            icon: TrendingUp,
            category: "More",
          },
          {
            name: "Settings",
            href: "/dashboard/admin/settings",
            icon: Settings,
            category: "More",
          },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();
  const generalItems = menuItems.filter((item) => item.category === "General");
  const moreItems = menuItems.filter((item) => item.category === "More");

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div
      className={`fixed top-2 left-2 z-10 h-[calc(100vh-10px)] overflow-hidden transition-all duration-300 ${
        expanded ? "w-52" : "w-28"
      } flex flex-col rounded-2xl bg-white pt-2`}
    >
      <Link href={"/"}>
        <div className="flex h-16 items-center justify-center">
          <TopskillLogo
            fill="#336AEA"
            width={expanded ? 170 : 100}
            height={expanded ? 62 : 100}
          />
        </div>
      </Link>

      <div className="relative mt-8 h-full flex-1 rounded-t-2xl border-2 border-[#E3DCDC] bg-white pb-8">
        {/* toggle button */}
        <div
          className={`absolute z-10 flex w-fit translate-y-[-50%] cursor-pointer items-center justify-center rounded-full border-2 border-[#E3DCDC] bg-white p-2 ${
            expanded ? "right-5" : "left-[50%] translate-x-[-50%]"
          }`}
          onClick={() => setExpanded(!expanded)}
          title={expanded ? "Collapse" : "Expand"}
        >
          {expanded ? (
            <PanelRightOpen size={20} color="#336AEA" />
          ) : (
            <PanelRightClose size={20} color="#336AEA" />
          )}
        </div>

        <div className="h-full px-3 pt-5">
          <div className="mt-4 flex h-full flex-col justify-between">
            <div
              className={`flex h-fit w-full flex-col justify-between gap-2 ${
                expanded ? "" : "items-center"
              }`}
            >
              {/* General Items */}
              <span className="text-xs font-semibold text-textPrimary">
                General
              </span>
              {generalItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = (() => {
                  // Recruiter specific logic
                  if (item.href === "/dashboard/recruiter/jobs") {
                    return router.pathname === item.href || 
                           router.pathname.includes("/post-job") || 
                           router.pathname.includes("/job-details");
                  }
                  if (item.href === "/dashboard/recruiter/candidates") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            !router.asPath.includes('from=shortlist') && 
                            !router.asPath.includes('from=hired'));
                  }
                  if (item.href === "/dashboard/recruiter/shortlist") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            router.asPath.includes('from=shortlist'));
                  }
                  if (item.href === "/dashboard/recruiter/hired") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            router.asPath.includes('from=hired'));
                  }
                  
                  // Talent specific logic
                  if (item.href === "/dashboard/talent/jobs") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/job-details") && 
                            !router.asPath.includes('from=applications'));
                  }
                  if (item.href === "/dashboard/talent/applications") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/job-details") && 
                            router.asPath.includes('from=applications'));
                  }
                  
                  return router.pathname === item.href;
                })();
                return (
                  <Link
                    href={item.href}
                    key={idx}
                    className={`flex items-center justify-center rounded-md transition-colors duration-200  ${
                      expanded
                        ? "w-full justify-start gap-3 px-3 py-2"
                        : "w-fit p-3"
                    } ${
                      isActive
                        ? "bg-[#336AEA] hover:bg-[#336AEA]/80"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <Icon
                      size={20}
                      color={isActive ? "#fff" : "#1C1C1CCC"}
                    />
                    {expanded && (
                      <span
                        className={`text-base font-medium ${
                          isActive ? "text-white" : "text-[#1C1C1CCC]"
                        }`}
                      >
                        {item.name}
                      </span>
                    )}
                  </Link>
                );
              })}

              {/* Divider */}
              <hr className="w-full border-r-2 border-[#E3DCDC]" />

              {/* More Items */}
              <span className="text-xs font-semibold text-textPrimary">
                More
              </span>
              {moreItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = (() => {
                  // Recruiter specific logic
                  if (item.href === "/dashboard/recruiter/jobs") {
                    return router.pathname === item.href || 
                           router.pathname.includes("/post-job") || 
                           router.pathname.includes("/job-details");
                  }
                  if (item.href === "/dashboard/recruiter/candidates") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            !router.asPath.includes('from=shortlist') && 
                            !router.asPath.includes('from=hired'));
                  }
                  if (item.href === "/dashboard/recruiter/shortlist") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            router.asPath.includes('from=shortlist'));
                  }
                  if (item.href === "/dashboard/recruiter/hired") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/candidate-details") && 
                            router.asPath.includes('from=hired'));
                  }
                  
                  // Talent specific logic
                  if (item.href === "/dashboard/talent/jobs") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/job-details") && 
                            !router.asPath.includes('from=applications'));
                  }
                  if (item.href === "/dashboard/talent/applications") {
                    return router.pathname === item.href || 
                           (router.pathname.includes("/job-details") && 
                            router.asPath.includes('from=applications'));
                  }
                  
                  return router.pathname === item.href;
                })();
                return (
                  <Link
                    href={item.href}
                    key={idx}
                    className={`flex items-center justify-center rounded-md transition-colors duration-200 ${
                      expanded
                        ? "w-full justify-start gap-3 px-3 py-2"
                        : "w-fit p-3"
                    } ${
                      isActive
                        ? "bg-[#336AEA] hover:bg-[#336AEA]/80"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <Icon
                      size={20}
                      color={isActive ? "#fff" : "#1C1C1CCC"}
                    />
                    {expanded && (
                      <span
                        className={`text-base font-medium ${
                          isActive ? "text-white" : "text-[#1C1C1CCC]"
                        }`}
                      >
                        {item.name}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div>
              <div
                className={`mx-auto flex cursor-pointer items-center justify-center rounded-md  transition-colors duration-200 hover:bg-[#336AEA]/80 bg-[#336AEA] mb-3 ${
                  expanded
                    ? "w-full justify-start gap-3 px-3 py-2"
                    : "w-fit p-3"
                }`}
                onClick={handleLogout}
              >
                <PhoneCall size={20} color={"#fff"} />
                {expanded && (
                  <span className={`text-base font-medium text-[#fff]`}>
                    Book a call
                  </span>
                )}
              </div>

              <hr className="mb-2 w-full border-r-2 border-[#C1C1C1]" />
              <div
                className={`mx-auto flex cursor-pointer items-center justify-center rounded-md transition-colors duration-200 hover:bg-gray-100 ${
                  expanded
                    ? "w-full justify-start gap-3 px-3 py-2"
                    : "w-fit p-3"
                }`}
                onClick={handleLogout}
              >
                <LogOut size={20} color={"#1C1C1CCC"} />
                {expanded && (
                  <span
                    className={`text-base font-medium text-[#1C1C1CCC]`}
                  >
                    Log Out
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 