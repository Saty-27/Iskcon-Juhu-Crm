import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Images,
  Calendar,
  Film,
  Tv,
  DollarSign,
  Target,
  Quote,
  FileText,
  Users,
  Mail,
  MessageSquare,
  Share,
  Home,
  Menu,
  X,
  Sparkles,
  Download,
  Settings,
  LayoutGrid,
  Info,
  Link2,
  Compass,
  Navigation
} from "lucide-react";

const Sidebar = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard", tourId: "dashboard-nav", group: "Overview" },

    { href: "/admin/site-settings", icon: Settings, label: "Site Settings", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/nav-links", icon: Navigation, label: "Navigation Menu", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/banners", icon: Images, label: "Hero Banners", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/quick-links", icon: Link2, label: "Hero Quick Links", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/home-about", icon: Info, label: "About Section", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/home-sections", icon: LayoutGrid, label: "Section Headings", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/explore-cards", icon: Compass, label: "Explore Cards", tourId: "content-nav", group: "Homepage" },
    { href: "/admin/process-section", icon: Sparkles, label: "Process Section", tourId: "content-nav", group: "Homepage" },

    { href: "/admin/events", icon: Calendar, label: "Events", tourId: "events-nav", group: "Content" },
    { href: "/admin/gallery", icon: Images, label: "Gallery", tourId: "content-nav", group: "Content" },
    { href: "/admin/videos", icon: Film, label: "Videos", tourId: "content-nav", group: "Content" },
    { href: "/admin/live-videos", icon: Tv, label: "Live Videos", tourId: "content-nav", group: "Content" },
    { href: "/admin/blog", icon: FileText, label: "Blog Management", tourId: "content-nav", group: "Content" },
    { href: "/admin/quotes", icon: Quote, label: "Quotes", tourId: "content-nav", group: "Content" },
    { href: "/admin/testimonials", icon: MessageSquare, label: "Testimonials", tourId: "content-nav", group: "Content" },

    { href: "/admin/donations", icon: DollarSign, label: "Donations", tourId: "donations-nav", group: "Donations" },
    { href: "/admin/donations-export", icon: Download, label: "Export Donations", tourId: "donations-nav", group: "Donations" },
    { href: "/admin/donation-categories", icon: Target, label: "Donation Categories", tourId: "categories-nav", group: "Donations" },

    { href: "/admin/footer-links", icon: Link2, label: "Footer Links", tourId: "content-nav", group: "Footer & Legal" },
    { href: "/admin/footer-settings", icon: Share, label: "Footer Settings", tourId: "content-nav", group: "Footer & Legal" },
    { href: "/admin/social-links", icon: Share, label: "Social Links", tourId: "content-nav", group: "Footer & Legal" },
    { href: "/admin/policies", icon: FileText, label: "Policies", tourId: "content-nav", group: "Footer & Legal" },
    { href: "/admin/policies-page", icon: FileText, label: "Policies Page", tourId: "content-nav", group: "Footer & Legal" },

    { href: "/admin/users", icon: Users, label: "Users", tourId: "users-nav", group: "People" },
    { href: "/admin/messages", icon: Mail, label: "Messages", tourId: "content-nav", group: "People" },
  ];

  // Preserve the order the groups are declared in above.
  const groupOrder = menuItems.reduce<string[]>((acc, item) => {
    if (!acc.includes(item.group)) acc.push(item.group);
    return acc;
  }, []);

  // Only the first link carrying a given tourId gets the attribute, so the
  // onboarding tour has exactly one element to anchor each step to.
  const seenTourIds = new Set<string>();
  const tourAttrFor = (tourId: string) => {
    if (seenTourIds.has(tourId)) return undefined;
    seenTourIds.add(tourId);
    return tourId;
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-gray-200 p-4 fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <h1 className="text-gray-900 font-bold text-xl">ISKCON Admin</h1>
          </Link>
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static md:translate-x-0 transition-transform left-0 top-16 md:top-0 bottom-0 w-64 bg-white border-r border-gray-200 overflow-y-auto md:h-screen md:sticky md:top-0 ${
          isMobileMenuOpen ? "translate-x-0 z-40" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          <Link href="/" className="hidden md:flex items-center gap-2 mb-8">
            <Home className="w-6 h-6 text-purple-600" />
            <span className="font-bold text-lg">ISKCON Admin</span>
          </Link>

          <nav className="space-y-6">
            {groupOrder.map((group) => (
              <div key={group} className="space-y-1">
                <p className="px-4 pb-1 text-[0.7rem] font-semibold uppercase tracking-wider text-gray-400">
                  {group}
                </p>
                {menuItems
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMobileMenu}
                        data-tour={tourAttrFor(item.tourId)}
                        className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                          isActive(item.href)
                            ? "bg-purple-100 text-purple-600"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <Icon className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    );
                  })}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
