import React from "react";
import { Link } from "react-router";
import { Sparkles, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#181816] text-[#E5E3DC] pt-16 pb-12 border-t border-[#2B2A27]">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#2C2B27]">
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#E65100] flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                EventSphere
              </span>
            </Link>
            <p className="text-sm text-[#A8A59C] max-w-sm leading-relaxed">
              A curated platform for India's tech summits, acoustic showcases,
              founder salons, and cultural retreats. Crafted for authentic
              real-world connections.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#8C8980]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Admin-verified events for quality & community safety</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Hubs
            </p>
            <ul className="space-y-2 text-sm text-[#A8A59C]">
              <li>
                <Link
                  to="/explore?city=Bengaluru"
                  className="transition-colors hover:text-white"
                >
                  Bengaluru (Silicon Plateau)
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?city=Mumbai"
                  className="transition-colors hover:text-white"
                >
                  Mumbai (Arts & Live Indie)
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?city=Delhi NCR"
                  className="transition-colors hover:text-white"
                >
                  Delhi NCR (Founders & Conclaves)
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?city=Pune"
                  className="transition-colors hover:text-white"
                >
                  Pune (Heritage & Engineering)
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?city=Hyderabad"
                  className="transition-colors hover:text-white"
                >
                  Hyderabad (Fintech & Sports)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Platform
            </p>
            <ul className="space-y-2 text-sm text-[#A8A59C]">
              <li>
                <Link
                  to="/explore"
                  className="transition-colors hover:text-white"
                >
                  Browse All Events
                </Link>
              </li>
              <li>
                <Link
                  to="/create-event"
                  className="transition-colors hover:text-white"
                >
                  Host an Event
                </Link>
              </li>
              <li>
                <Link
                  to="/schedule"
                  className="transition-colors hover:text-white"
                >
                  Personal Schedule Planner
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="transition-colors hover:text-white"
                >
                  Saved Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="transition-colors hover:text-white"
                >
                  User Profile Dossier
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="transition-colors hover:text-white"
                >
                  Organizer Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A776F] gap-4">
          <p>
            © {new Date().getFullYear()} EventSphere. Crafted with intention for
            communities.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;