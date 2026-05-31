"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import type { Lang } from "@/lib/projects";

const videoMap: Record<string, { video: string; poster?: string }> = {
  "drone-vision": {
    video: "/videos/drone-vision.mp4",
    poster: "/posters/drone-vision.jpg",
  },
  "sensor-fusion-slam": {
    video: "/videos/sensor-fusion-slam.mp4",
    poster: "/posters/sensor-fusion-slam.jpg",
  },
  "fpga-hardware": {
    video: "/videos/fpga-hardware.mp4",
    poster: "/posters/fpga-hardware.jpg",
  },
};

export default function ProjectClient({
  project,
  lang,
  slug,
}: {
  project: {
    slug: string;
    title: string;
    subtitle: string;
    tag: string;
    summary: string;
    content: string;
  };
  lang: Lang;
  slug: string;
}) {
  const toggleLang = lang === "zh" ? "en" : "zh";
  const media = videoMap[slug] ?? { video: "/hero-video.mp4" };

  // 当用户在详情页手动切换语言时，顺便把本地缓存也刷新，确保返回主页时状态一致
  const handleLangToggle = () => {
    try {
      window.localStorage.setItem("homepage-lang", toggleLang);
    } catch {}
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans antialiased">
      {/* 绝对中轴对称的高级胶囊顶栏 */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 pt-4 md:px-8">
          <div className="relative flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-xl">
            {/* 左侧：返回到主页的项目锚点 */}
            <div className="flex my-auto">
              <Link
                href="/#projects"
                className="text-sm font-medium uppercase tracking-[0.16em] text-white flex items-center gap-1.5"
              >
                <span>WPC</span>
                <span className="text-white/20">/</span>
                <span className="text-xs tracking-[0.12em] font-light text-white/50">
                  AUTONOMY
                </span>
              </Link>
            </div>

            {/* 中央提示文案 */}
            <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex">
              <span className="text-xs uppercase tracking-[0.25em] text-white/40 font-mono">
                {lang === "zh" ? "项目学术文献 / 构建详情" : "Project Documentation"}
              </span>
            </nav>

            {/* 右侧：中英文自适应反色胶囊按钮 */}
            <div className="flex my-auto">
              <Link
                href={`/projects/${slug}/${toggleLang}`}
                onClick={handleLangToggle}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-mono font-bold text-white transition hover:bg-white/10"
              >
                {lang === "zh" ? "EN" : "中"}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero 首屏展示区 */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 md:px-10 md:pt-40">
        <div className="absolute inset-0 bg-black" />

        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={media.poster || undefined}
        >
          <source src={media.video} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-white/8 backdrop-blur-md" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
        <div className="absolute inset-x-8 top-8 h-24 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50 font-mono">
            {project.tag}
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.2] tracking-tight md:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/70 md:text-lg md:leading-9 font-light">
            {project.subtitle}
          </p>

          <div className="mt-10">
            <Link
              href="/#projects"
              className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15 hover:scale-[1.02]"
            >
              {lang === "zh" ? "← 返回" : "← Back"}
            </Link>
          </div>
        </div>
      </section>

      {/* Markdown 长文核心学术论证渲染区 */}
      <section className="border-t border-white/10 bg-[#0a0a0a] px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-8 shadow-2xl backdrop-blur-xl md:p-14">
            <article className="markdown-content text-white/80 font-light leading-8 prose prose-invert max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  img: ({ src, alt }) => {
                    if (typeof src !== "string" || !src.trim()) return null;

                    return (
                      <img
                        src={src}
                        alt={alt ?? ""}
                        className="mx-auto my-8 block max-w-full rounded-2xl border border-white/10 shadow-xl"
                      />
                    );
                  },
                }}
              >
                {project.content}
              </ReactMarkdown>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}