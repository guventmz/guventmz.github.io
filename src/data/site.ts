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

export const work = {
  employer: "Insider",
  since: "2021",
  toolsIntro: "Internal AI tools the whole data team uses daily, analysts and engineers alike.",
  tools: [
    {
      name: "MCP servers for Airflow and Power BI",
      text: "Claude works with our pipelines and dashboards directly.",
    },
    {
      name: "Auditing and review MCPs",
      text: "Check pipelines and SQL before they ship.",
    },
    {
      name: "Claude Code skills",
      text: "Playbooks for each tool, including one that moves Pentaho jobs to Python.",
    },
    {
      name: "Databricks migration MCPs",
      text: "Tooling for our move from MySQL to Databricks, where I'm the main engineer.",
    },
  ],
  items: [
    { figure: "34", text: "New data domains in one quarter on an Airflow pattern I set, against a goal of ten." },
    { figure: "200+", text: "ETL pipelines I maintain, over 100 of them daily." },
    { figure: "−81%", text: "Runtime on key jobs, by loading only changed records." },
    { figure: "−18%", text: "AWS spend, while Airflow capacity grew." },
  ],
};
