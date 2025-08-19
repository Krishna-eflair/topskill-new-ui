const PAGE_TITLES: Record<string, string> = {
  "/dashboard/talent": "Dashboard",
  "/dashboard/recruiter": "Dashboard",
  "/dashboard/admin": "Dashboard",

  // Recruiter dashboard pages
  "/dashboard/recruiter/jobs": "Jobs",
  "/dashboard/recruiter/candidates": "Candidates",
  "/dashboard/recruiter/shortlist": "Shortlist",
  "/dashboard/recruiter/hired": "Hired",
  "/dashboard/recruiter/transactions": "Transactions",
  "/dashboard/recruiter/settings": "App Settings",
  "/dashboard/recruiter/post-job": "Post a Job",
  "/dashboard/recruiter/job-details": "Job Details",
  "/dashboard/recruiter/candidate-details": "Candidate Details",

  // Talent dashboard pages
  "/dashboard/talent/profile": "My Profile",
  "/dashboard/talent/jobs": "Job Search",
  "/dashboard/talent/applications": "Applications",
  "/dashboard/talent/skills": "Skills",
  "/dashboard/talent/job-details": "Job Details",

  // Admin dashboard pages
  "/dashboard/admin/users": "Users",
  "/dashboard/admin/recruiters": "Recruiters",
  "/dashboard/admin/talents": "Talents",
  "/dashboard/admin/jobs": "Jobs",
  "/dashboard/admin/reports": "Reports",
  "/dashboard/admin/settings": "Settings",
};

export function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  if (/^\/workspace\/[^/]+$/.test(pathname)) return PAGE_TITLES["/workspace/[id]"];
  if (/^\/workspace\/[^/]+\/booking$/.test(pathname)) return PAGE_TITLES["/workspace/[id]/booking"];
  if (/^\/workspace\/[^/]+\/checkout$/.test(pathname)) return PAGE_TITLES["/workspace/[id]/checkout"];
  return "";
}

export default PAGE_TITLES; 