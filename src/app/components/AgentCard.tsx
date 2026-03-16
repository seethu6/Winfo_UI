import { useState } from "react";
import { BookOpen, ArrowRight } from "lucide-react";
import type { AgentItem } from "../services/api";

interface AgentCardProps {
  agent: AgentItem;
}

export function AgentCard({ agent }: AgentCardProps) {
  const [expanded, setExpanded] = useState(false);

  const statusColor: Record<string, string> = {
    Knowledge: "text-blue-600",
    Live: "text-green-600",
    Upcoming: "text-orange-500",
  };

  const statusBg: Record<string, string> = {
    Knowledge: "bg-blue-50",
    Live: "bg-green-50",
    Upcoming: "bg-orange-50",
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Status Badge */}
      <div className="flex justify-end">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[agent.status]} ${statusBg[agent.status]}`}
        >
          <BookOpen className="w-3 h-3" />
          {agent.status}
        </span>
      </div>

      {/* Name */}
      <h3 className="text-gray-900" style={{ fontSize: "14px", fontWeight: 600, lineHeight: "1.4" }}>
        {agent.name}
      </h3>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {agent.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-medium border border-gray-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <div>
        <p className="text-gray-500 text-sm leading-relaxed">
          {expanded ? agent.description : agent.description.slice(0, 80) + (agent.description.length > 80 ? "..." : "")}
        </p>
        {agent.description.length > 80 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-blue-600 text-sm mt-1 hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      {/* CTA Button */}
      <div className="mt-auto pt-2">
        <button className="w-full flex items-center justify-center gap-2 bg-[#2d4a6b] hover:bg-[#1e3a5f] text-white text-sm py-2.5 px-4 rounded-lg transition-colors duration-200">
          Chat with this agent
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
