// ✏️ Edit this file to update the whole site. Anything marked PLACEHOLDER needs your real link.
export const profile = {
  name: "Akshay Aramani",
  role: "Business Analytics | MBA 2025–2027",
  tagline:
    "I turn messy business data into clear dashboards and decisions, using SQL, Python, Power BI and Excel. Currently aiming for Data Analyst/Business Intelligence roles.",
  location: "Dombivli, Maharashtra",
  email: "@2025.akshaya@isu.ac.in",
  linkedin: "https://www.linkedin.com/in/akshay-aramani",
  github: "https://github.com/AkshayAramani",
  resume: "/Akshay_Resume.pdf", // PLACEHOLDER: drop your PDF in /public with this name
  photo: "/Akshay_Aramani_Profile.jpg", // PLACEHOLDER: drop your photo in /public with this name
};

export const stats = [
  { value: "10,000+", label: "sales records analysed" },
  { value: "~1,000", label: "KEF student IDs updated" },
  { value: "15+", label: "modules UAT-tested" },
  { value: "L1–L8", label: "approval levels validated" },
];

export const experience = [
  {
    title: "IT Intern",
    org: "Kotak Education Foundation",
    period: "May – Oct 2026",
    points: [
      "Tested ERPNext procurement workflows: Expense Requests, RFQs, Supplier Quotations, Purchase Orders, Payment Requests, GRN/SRN and Purchase Invoices.",
      "Mapped and validated value-based approval workflows across L1–L8, tracking transactions through Procurement and Accounts stages.",
      "Compared Purchase Orders, GRN/SRN and Purchase Invoices to catch mismatches between ordered, received and invoiced items.",
      "Ran comparison testing and UAT of OneKEF against the legacy AWS platform across 15+ modules and multiple user roles, documenting discrepancies before production migration.",
      "Updated and validated LMS records (student/teacher data, batches, lesson-wise attendance) for ~1,000 KEF IDs, and consolidated ~146 SurveyCTO form records into a structured spreadsheet.",
      "Built a RAG-based policy search prototype (PDF extraction/OCR, embeddings, FAISS, Python and Flask) with source and page attribution.",
    ],
    tags: ["ERPNext", "UAT", "Data validation", "RAG", "FAISS", "Flask"],
  },
  {
    title: "NGO Intern",
    org: "Kotak Education Foundation",
    period: "Nov 2025",
    points: [
      "Analysed 14+ organisations and evaluated 15+ AI vendors to find verification gaps and compare vendor capabilities.",
      "Recommended 6 AI solutions across 3 use cases.",
    ],
    tags: ["Research", "Vendor evaluation", "Excel", "Stakeholder communication"],
  },
];

export const projects = [
  {
    name: "Superstore Sales & Profit Dashboard",
    period: "Apr 2026",
    text: "Analysed 10,000+ records with SQL and Power BI to find sales trends, profit drivers and loss-making sub-categories. Built an interactive dashboard with 3 KPIs and multi-level filters.",
    tags: ["Power BI", "SQL", "Python"],
    link: "https://github.com/AkshayAramani/Sales-Profit-Analysis-Dashboard-Power-BI-SQL-", // PLACEHOLDER: GitHub repo link
  },
  {
    name: "Customer Revenue & Financial Segmentation",
    period: "Feb 2026",
    text: "Analysed 1,000+ transactions for revenue trends and buying patterns. Segmented customers into 3–4 value groups and built a dashboard with 4+ KPIs.",
    tags: ["Revenue analytics", "KPIs", "Power BI"],
    link: "https://github.com/AkshayAramani/Customer-Revenue-Financial-Segmentation-Power-BI", // PLACEHOLDER: GitHub repo link
  },
];

export const skills = [
  { group: "Analytics", items: ["Data analysis", "Data cleaning & validation", "Data visualisation", "KPI reporting", "Dashboard development"] },
  { group: "Tools", items: ["MS Excel", "Power BI", "SQL", "Python", "Google Sheets", "Git/GitHub"] },
  { group: "ERP & procurement", items: ["ERPNext", "Procurement workflows", "Purchase orders", "RFQ & quotation analysis", "Vendor analysis", "Approval workflow testing"] },
];

export const education = [
  { degree: "MBA, Business Analytics", place: "ITM Skills University, Navi Mumbai", year: "2025–2027", score: "CGPA awaited" },
  { degree: "BSc-IT", place: "SIES (Nerul) College of Arts, Science & Commerce", year: "2025", score: "CGPA 8.73" },
  { degree: "XII", place: "Model College, Kalyan", year: "2022", score: "66.67%" },
  { degree: "X", place: "St. Therese Convent High School, Dombivli", year: "2020", score: "78.20%" },
];

export const highlights = [
  "1st Prize, ASIFA 2025–26 International Research Competition (Business Analytics batch)",
  "Research Project Head, Nethra Research Cell: designed data-collection forms and supported the ASIFA International Research Conference",
  "IBM: Data Visualization and Dashboards with Excel and Cognos (2026)",
  "Microsoft: Data Analysis and Visualization with Power BI (2026)",
  "IBM: Databases and SQL for Data Science with Python (2026)",
];
