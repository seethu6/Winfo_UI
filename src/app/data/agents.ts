export type AgentStatus = "Knowledge" | "Live" | "Upcoming";
export type AgentCategory =
  | "Oracle Standard Agents"
  | "Oracle Custom Agents"
  | "Oracle EBS Agents"
  | "Salesforce Agents"
  | "Custom Built Agents";

export interface Agent {
  id: number;
  name: string;
  category: AgentCategory;
  status: AgentStatus;
  tags: string[];
  description: string;
}

export const agents: Agent[] = [
  // Oracle Standard Agents
  {
    id: 1,
    name: "Planning Measure Expression Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with planning measure expressions. The knowledge for this agent covers all aspects of planning measures.",
  },
  {
    id: 2,
    name: "Planning Cycle Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with planning cycles. The knowledge for this agent covers planning cycle management and optimization.",
  },
  {
    id: 3,
    name: "Planning Order Release Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with planning order releases. The knowledge f covers order release processes and workflows.",
  },
  {
    id: 4,
    name: "B2B Message Processor - Analyze...",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Analyzes additional document types for B2B message processing and integration workflows.",
  },
  {
    id: 5,
    name: "Inventory Aging Advisor",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Provides advice on inventory aging. The knowledge covers aging analysis and remediation strategies.",
  },
  {
    id: 6,
    name: "Inventory Reservation Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with inventory reservations. The knowledge covers reservation management and allocation.",
  },
  {
    id: 7,
    name: "Cycle Count Analysis Advisor",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Provides analysis for cycle counts. The knowledge for this agent covers cycle counting methodologies.",
  },
  {
    id: 8,
    name: "Stock Location Advisor",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Advises on stock locations. The knowledge for this agent covers warehouse slotting and optimization.",
  },
  {
    id: 9,
    name: "Fulfillment Processing Assistant - Use...",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with fulfillment processing and order management across various channels.",
  },
  {
    id: 10,
    name: "Receipt Creation Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with receipt creation and management. Covers all aspects of receiving processes.",
  },
  {
    id: 11,
    name: "Inventory Organization Update Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with updating inventory organization settings and configurations.",
  },
  {
    id: 12,
    name: "Recalls Curation Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with curating recalls. The knowledge covers product recall processes and compliance.",
  },
  {
    id: 13,
    name: "Maintenance Work Order Cost Estimatio...",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Advises on cost estimation for maintenance work orders and asset management.",
  },
  {
    id: 14,
    name: "Supplier Accruals Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with supplier accruals and accounts payable processes.",
  },
  {
    id: 15,
    name: "Procurement Contract Advisor",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Provides guidance on procurement contracts, terms, and compliance requirements.",
  },
  {
    id: 16,
    name: "Demand Forecasting Assistant",
    category: "Oracle Standard Agents",
    status: "Knowledge",
    tags: ["SCM", "26A"],
    description:
      "Assists with demand forecasting and supply chain planning optimization.",
  },
  {
    id: 17,
    name: "Purchase Order Management Agent",
    category: "Oracle Standard Agents",
    status: "Live",
    tags: ["SCM", "26A"],
    description:
      "Manages purchase orders end-to-end from creation to fulfillment and closure.",
  },
  {
    id: 18,
    name: "Warehouse Management Advisor",
    category: "Oracle Standard Agents",
    status: "Live",
    tags: ["WMS", "26A"],
    description:
      "Provides comprehensive warehouse management guidance and process optimization.",
  },
  // Oracle Custom Agents
  {
    id: 19,
    name: "Custom Pricing Engine Agent",
    category: "Oracle Custom Agents",
    status: "Knowledge",
    tags: ["OCC", "26A"],
    description:
      "Custom pricing engine that handles complex pricing rules and customer-specific pricing.",
  },
  {
    id: 20,
    name: "Order Orchestration Assistant",
    category: "Oracle Custom Agents",
    status: "Knowledge",
    tags: ["OOM", "26A"],
    description:
      "Orchestrates complex order management workflows across multiple systems.",
  },
  {
    id: 21,
    name: "Customer Returns Processor",
    category: "Oracle Custom Agents",
    status: "Knowledge",
    tags: ["CX", "26A"],
    description:
      "Processes customer returns and manages reverse logistics workflows efficiently.",
  },
  {
    id: 22,
    name: "Revenue Recognition Agent",
    category: "Oracle Custom Agents",
    status: "Upcoming",
    tags: ["FIN", "26A"],
    description:
      "Automates revenue recognition calculations based on ASC 606 compliance requirements.",
  },
  // Oracle EBS Agents
  {
    id: 23,
    name: "EBS Financial Reconciliation Agent",
    category: "Oracle EBS Agents",
    status: "Knowledge",
    tags: ["EBS", "R12"],
    description:
      "Reconciles financial data across Oracle EBS modules including GL, AP, and AR.",
  },
  {
    id: 24,
    name: "EBS Payroll Processing Assistant",
    category: "Oracle EBS Agents",
    status: "Knowledge",
    tags: ["EBS", "R12"],
    description:
      "Assists with payroll processing and HR module management in Oracle EBS.",
  },
  {
    id: 25,
    name: "EBS Inventory Control Agent",
    category: "Oracle EBS Agents",
    status: "Knowledge",
    tags: ["EBS", "R12"],
    description:
      "Controls and manages inventory transactions and valuations in Oracle EBS.",
  },
  {
    id: 26,
    name: "EBS Fixed Assets Manager",
    category: "Oracle EBS Agents",
    status: "Upcoming",
    tags: ["EBS", "R12"],
    description:
      "Manages fixed assets lifecycle including additions, transfers, and disposals.",
  },
  // Salesforce Agents
  {
    id: 27,
    name: "Lead Scoring Intelligence Agent",
    category: "Salesforce Agents",
    status: "Knowledge",
    tags: ["CRM", "SF"],
    description:
      "Intelligently scores leads based on behavioral and demographic data patterns.",
  },
  {
    id: 28,
    name: "Opportunity Pipeline Advisor",
    category: "Salesforce Agents",
    status: "Knowledge",
    tags: ["CRM", "SF"],
    description:
      "Provides insights and recommendations for managing sales opportunity pipelines.",
  },
  {
    id: 29,
    name: "Customer 360 Insights Agent",
    category: "Salesforce Agents",
    status: "Live",
    tags: ["CRM", "SF"],
    description:
      "Delivers comprehensive 360-degree customer insights from Salesforce data.",
  },
  {
    id: 30,
    name: "Service Case Resolution Agent",
    category: "Salesforce Agents",
    status: "Knowledge",
    tags: ["SVC", "SF"],
    description:
      "Assists service agents in resolving customer cases faster with AI-powered suggestions.",
  },
  // Custom Built Agents
  {
    id: 31,
    name: "ESG Compliance Monitor",
    category: "Custom Built Agents",
    status: "Knowledge",
    tags: ["ESG", "Custom"],
    description:
      "Monitors environmental, social, and governance compliance across operations.",
  },
  {
    id: 32,
    name: "AI Document Extractor",
    category: "Custom Built Agents",
    status: "Knowledge",
    tags: ["NLP", "Custom"],
    description:
      "Extracts structured data from unstructured documents using advanced AI techniques.",
  },
  {
    id: 33,
    name: "Anomaly Detection Agent",
    category: "Custom Built Agents",
    status: "Live",
    tags: ["ML", "Custom"],
    description:
      "Detects anomalies in business data streams and alerts stakeholders in real-time.",
  },
  {
    id: 34,
    name: "Multi-ERP Integration Agent",
    category: "Custom Built Agents",
    status: "Upcoming",
    tags: ["INT", "Custom"],
    description:
      "Integrates data across multiple ERP systems with intelligent mapping and transformation.",
  },
];
