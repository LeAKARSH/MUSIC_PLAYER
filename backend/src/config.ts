import path from "path";

const projectRoot = path.resolve(process.cwd(), "..");

export const config = {
  port: parseInt(process.env.PORT || "4000"),
  qbit: {
    url: process.env.QBIT_URL || "http://localhost:8080",
    username: process.env.QBIT_USERNAME || "admin",
    password: process.env.QBIT_PASSWORD || "adminadmin",
  },
  paths: {
    downloads: process.env.DOWNLOADS_PATH || path.join(projectRoot, "qbit", "downloads"),
    transcoded: process.env.TRANSCODED_PATH || path.join(process.cwd(), "transcoded"),
  },
};
