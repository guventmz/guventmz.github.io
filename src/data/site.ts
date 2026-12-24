export const site = {
  name: "Güven Temiz",
  role: "Senior data engineer",
  place: "Istanbul",
  description:
    "Güven Temiz builds AI tools, data systems and native iOS apps. Senior data engineer in Istanbul.",
  email: "guvenntmz@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/guventmz" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/guvenntmz/" },
  ],
  cv: "/cv.pdf",
};

export const work = {
  employer: "Insider One",
  since: "2021",
  toolsIntro: "Internal AI tools the whole data team uses daily, analysts and engineers alike.",
  tools: [
    {
      name: "MCP servers for MySQL, Airflow and Pentaho",
      text: "Claude works with our databases and pipelines directly.",
    },
    {
      name: "AI pull-request reviews",
      text: "Part of our Airflow delivery checks.",
    },
    {
      name: "Claude Code plugins and skills",
      text: "For inspecting Power BI reports, following warehouse conventions and migrating ETL jobs.",
    },
    {
      name: "Databricks migration tooling",
      text: "For our move from MySQL, now in its early stages. I'm the main engineer.",
    },
  ],
  items: [
    { figure: "34", text: "Data domains in one quarter, against a goal of ten." },
    { figure: "200+", text: "ETL pipelines I maintain, 100+ of them daily." },
    { figure: "−81%", text: "Runtime on selected jobs, from incremental loads." },
    { figure: "−18%", text: "AWS spend, while Airflow capacity grew." },
  ],
};
