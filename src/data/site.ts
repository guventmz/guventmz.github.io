export const site = {
  name: "Güven Temiz",
  role: "Software and data engineer",
  place: "Istanbul",
  description:
    "Güven Temiz builds AI tools, data systems and native iOS apps. Software and data engineer in Istanbul.",
  email: "guvenntmz@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/guventmz" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/guvenntmz/" },
  ],
  cv: "/cv.pdf",
};

type ToolMarkName = "airflow" | "powerbi" | "claude" | "databricks" | "review";

export const work = {
  employer: "Insider",
  since: "2021",
  toolsIntro: "Internal AI tools the whole data team uses daily, analysts and engineers alike.",
  tools: [
    {
      marks: ["airflow", "powerbi"] as ToolMarkName[],
      name: "MCP servers for Airflow and Power BI",
      text: "Claude works with our pipelines and dashboards directly.",
    },
    {
      marks: ["review"] as ToolMarkName[],
      name: "Auditing and review MCPs",
      text: "Check pipelines and SQL before they ship.",
    },
    {
      marks: ["claude"] as ToolMarkName[],
      name: "Claude Code skills",
      text: "Playbooks for each tool, including one that moves Pentaho jobs to Python.",
    },
    {
      marks: ["databricks"] as ToolMarkName[],
      name: "Databricks migration MCPs",
      text: "Tooling for our move from MySQL to Databricks, where I'm the main engineer.",
    },
  ],
  items: [
    { figure: "34", text: "Data domains in one quarter, against a goal of ten." },
    { figure: "200+", text: "ETL pipelines I maintain, 100+ of them daily." },
    { figure: "−81%", text: "Runtime on key jobs, from incremental loads." },
    { figure: "−18%", text: "AWS spend, while Airflow capacity grew." },
  ],
};
