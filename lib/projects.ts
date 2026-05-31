import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type Lang = "zh" | "en";

// 定位到你存放 Markdown 项目文件的物理路径
const dir = path.join(process.cwd(), "content/projects");

// 完美对齐王鹏程的三个核心研发项目
export const slugs = ["drone-vision", "sensor-fusion-slam", "fpga-hardware"] as const;

export function getProject(slug: string, lang: Lang) {
  const filePath = path.join(dir, `${slug}.${lang}.md`);
  if (!fs.existsSync(filePath)) return null;

  const file = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(file);

  return {
    slug,
    title: String(data.title ?? ""),
    subtitle: String(data.subtitle ?? ""),
    tag: String(data.tag ?? ""),
    summary: String(data.summary ?? ""),
    content,
  };
}