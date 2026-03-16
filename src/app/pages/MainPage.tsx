import { useState, useMemo, useEffect, useCallback } from "react";
import { Search, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { AgentCard } from "../components/AgentCard";
import { type AgentCategory, type AgentStatus } from "../data/agents";
import { fetchAgents, clearToken, type AgentItem } from "../services/api";

const CATEGORIES: AgentCategory[] = [
  "Oracle Standard Agents",
  "Oracle Custom Agents",
  "Oracle EBS Agents",
  "Salesforce Agents",
  "Custom Built Agents",
];

const STATUS_FILTERS: { label: string; value: AgentStatus | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Knowledge", value: "Knowledge" },
  { label: "Live", value: "Live" },
  { label: "Upcoming", value: "Upcoming" },
];

export default function MainPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<AgentCategory>("Oracle Standard Agents");
  const [activeStatus, setActiveStatus] = useState<AgentStatus | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [agents, setAgents] = useState<AgentItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadAgents = useCallback(async () => {
    setLoading(true);
    try {
      const filters: { typeofAgent?: string; base?: string; search?: string } = {};

      if (searchQuery.trim()) {
        // Generic search — passed as value to both keys per the API contract
        filters.search = searchQuery.trim();
      } else {
        filters.typeofAgent = activeCategory;
        if (activeStatus !== "All") filters.base = activeStatus;
      }

      const res = await fetchAgents(filters);
      setAgents(res.data);
    } catch {
      setAgents([]);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, activeStatus, searchQuery]);

  useEffect(() => {
    loadAgents();
  }, [loadAgents]);

  const filteredAgents = useMemo(() => {
    // When search is active the backend already searches across all categories,
    // so we skip the category filter client-side.
    if (searchQuery.trim()) return agents;
    return agents;
  }, [agents, searchQuery]);

  const categoryCounts = useMemo(() => {
    const base = agents;
    return {
      All: base.length,
      Knowledge: base.filter((a) => a.status === "Knowledge").length,
      Live: base.filter((a) => a.status === "Live").length,
      Upcoming: base.filter((a) => a.status === "Upcoming").length,
    };
  }, [agents]);

  const handleLogout = () => {
    clearToken();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f5f6f8]">
      <Header onLogout={handleLogout} />

      {/* Hero Section */}
      <div className="text-center pt-10 pb-6 px-4">
        <h1 className="text-[#2d4a6b]" style={{ fontSize: "2.25rem", fontWeight: 700 }}>
          WinfoAgents
        </h1>
        <p className="text-gray-500 mt-2" style={{ fontSize: "1.05rem" }}>
          Intelligent, Collaborative, and Scalable AI Workforce
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center px-4 mb-6">
        <div className="flex flex-wrap justify-center gap-2 bg-white rounded-full border border-gray-200 p-1.5 shadow-sm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveStatus("All");
                setSearchQuery("");
              }}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-200 whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-[#2d4a6b] text-white shadow"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Status Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 mb-8">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search all agents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 w-64 shadow-sm"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-2 py-1.5 shadow-sm">
          {STATUS_FILTERS.map(({ label, value }) => {
            const count = value === "All" ? categoryCounts.All : categoryCounts[value as AgentStatus];
            return (
              <button
                key={value}
                onClick={() => setActiveStatus(value)}
                className={`px-3.5 py-1.5 rounded-md text-sm transition-all duration-200 ${
                  activeStatus === value
                    ? "bg-[#2d4a6b] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        {/* Filter By Dropdown */}
        <div className="relative">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 shadow-sm transition-colors"
          >
            Filter by
            <ChevronDown className={`w-4 h-4 transition-transform ${filterOpen ? "rotate-180" : ""}`} />
          </button>
          {filterOpen && (
            <div className="absolute top-full mt-2 right-0 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-10 min-w-[160px]">
              <p className="px-4 py-1 text-xs text-gray-400 uppercase tracking-wider">Sort by</p>
              {["Name (A-Z)", "Name (Z-A)", "Status", "Tags"].map((option) => (
                <button
                  key={option}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setFilterOpen(false)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-gray-200 mb-8" />

      {/* Agent Cards Grid */}
      <div className="max-w-[1400px] mx-auto px-6 pb-12">
        {loading ? (
          <div className="text-center py-20 text-gray-400">
            <span className="inline-block w-6 h-6 border-2 border-[#2d4a6b] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-sm">Loading agents...</p>
          </div>
        ) : filteredAgents.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No agents found matching your criteria.</p>
            <p className="text-sm mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-4">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent._id} agent={agent} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
