import DashboardLayout from "@/components/layouts/DashboardLayout";
import Link from "next/link";

export default function TestSidebar() {
  return (
    <DashboardLayout userType="recruiter" title="Test Sidebar">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Sidebar Test Page</h1>
        <p className="text-gray-600">
          This page is used to test the sidebar behavior. Try expanding the sidebar and then navigating to different pages.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Test Navigation</h2>
            <div className="space-y-2">
              <Link 
                href="/dashboard/recruiter/jobs" 
                className="block text-blue-600 hover:underline"
              >
                Go to Jobs
              </Link>
              <Link 
                href="/dashboard/recruiter/candidates" 
                className="block text-blue-600 hover:underline"
              >
                Go to Candidates
              </Link>
              <Link 
                href="/dashboard/recruiter/shortlist" 
                className="block text-blue-600 hover:underline"
              >
                Go to Shortlist
              </Link>
              <Link 
                href="/dashboard/recruiter/hired" 
                className="block text-blue-600 hover:underline"
              >
                Go to Hired
              </Link>
            </div>
          </div>
          
          <div className="p-4 border rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Expand the sidebar using the toggle button</li>
              <li>Navigate to different pages using the links above</li>
              <li>Verify that the sidebar stays expanded across navigation</li>
              <li>Check that the sidebar state persists in localStorage</li>
            </ol>
          </div>
        </div>
        
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Expected Behavior:</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Sidebar should maintain its expanded/collapsed state when navigating</li>
            <li>• State should persist even after page refresh</li>
            <li>• Layout should adjust properly based on sidebar state</li>
            <li>• Active menu items should be highlighted correctly</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
} 