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
  items: [
    {
      figure: "172 s → 0.4 s",
      text: "Moved the analytics layer from Dremio to Snowflake with tooling that transpiles every view and rebuilds the chain in dependency order. Typical queries got 3–4× faster.",
    },
    {
      figure: "34 domains",
      text: "Moved all ten major API flows from Pentaho to a standard Airflow pattern, then shipped 34 new domains in one quarter against a goal of ten.",
    },
    {
      figure: "3 MCP servers",
      text: "For MySQL, Airflow and Pentaho, with read-only guards, plus five Claude Code plugins the data team uses to follow warehouse conventions and inspect pipelines.",
    },
    {
      figure: "−81%",
      text: "Runtime on selected jobs, by loading only changed records from source APIs. I maintain 200+ ETL pipelines, over 100 of them daily.",
    },
    {
      figure: "−18%",
      text: "AWS spend while Airflow capacity grew, and an idempotent hourly job that replaced a manual sales-ops activation step.",
    },
  ],
};
