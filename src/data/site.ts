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
    { chart: "time", figure: "0.4 s", text: "A typical query, down from 172 s, after I moved analytics from Dremio to Snowflake." },
    { chart: "domains", figure: "34", text: "New data domains in one quarter on an Airflow pattern I set, against a goal of ten." },
    { chart: "pipelines", figure: "200+", text: "ETL pipelines I maintain, over 100 of them daily." },
    { chart: "runtime", figure: "−81%", text: "Runtime on key jobs, by loading only changed records." },
    { chart: "aws", figure: "−18%", text: "AWS spend, while Airflow capacity grew." },
    { chart: "mcp", figure: "3", text: "MCP servers and five Claude Code plugins the data team uses." },
  ],
};
