"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Lang = "zh" | "en";

const content = {
  zh: {
    nav: {
      about: "关于",
      projects: "项目",
      focus: "方向",
      contact: "联系",
    },
    hero: {
      badge: "王鹏程 · 个人主页",
      title1: "软硬协同构筑",
      title2: "机器人具身智能与边缘感知系统",
      desc:
        "聚焦多源传感器融合 SLAM、边缘侧 AI 极限压缩部署、智能机器人系统开发与多协议FPGA系统设计。致力于打破算法与硬件壁垒，实现复杂物理系统的低延迟闭环控制。",
      chips: ["机器人与自主系统", "边缘端目标检测", "多源融合 SLAM", "FPGA / 嵌入式开发"],
    },
    about: {
      label: "关于我",
      title: "测控基座、算法实装与边缘芯片的交汇处。",
      p1:
        "我的研究兴趣聚焦于具身智能、边缘计算与微纳智能感知仪器。在科研与工程实践中，我不满足于仅在高性能服务器上运行深度学习拟合，我更关注如何将先进的计算机视觉与控制算法，通过模型剪枝、量化及底层硬件加速，实装于算力受限的极限边缘节点（如端侧嵌入式设备、FPGA 软核）。",
      p2:
        "作为多项机电一体化与嵌入式研发项目的负责人，我具备从高层全栈推理平台到底层硬件协议转换（USB/UART/SPI/I2C）的完整软硬件打通能力。我坚信，真正优秀的智能系统研发，应当是深刻的物理先验、硬核的机电工程实力与前沿 AI 算法的闭环融合。",
    },
    projects: {
      label: "研发项目",
      title: "我正在构建的工作。",
      desc:
        "这些项目集中体现了我目前的学术兴趣：用硬核的底层工程实力，去承载、加速并落地真实物理世界中的计算智能问题。",
      more: "查看详情",
      items: [
        {
          slug: "drone-vision",
          title: "DroneVisionWeb 无人机边缘目标检测全栈平台",
          subtitle: "基于 TensorRT 的轻量化航拍视觉感知系统",
          description:
            "针对空中自主系统边缘算力极度受限、航拍图像视角多变问题，基于 YOLOv12 开展深度定制。利用 TensorRT 实现了模型的极限压缩、编译与 INT8/FP16 量化（最终优化体积 41.9MB），打通了包含 HTML5/Canvas 交互界面、实时流媒体传输与高效后端推理的完整全栈平台，并全套开源。",
          tag: "边缘 AI · 计算机视觉 · 平台集成",
        },
        {
          slug: "sensor-fusion-slam",
          title: "多源多模态融合自主导航机器人系统",
          subtitle: "基于双因子耦合动态权重调整的建图与路径规划",
          description:
            "主导面向未知、非结构化复杂环境的机器人自主导航算法设计。提出一种‘双因子耦合动态权重调整’机制，深度优化了经典 A* 与 DWA 路径规划算法在面对动态障碍物时的决策鲁棒性；完成点线特征融合的视觉/惯性 SLAM 稳健位姿估计。成果已申报 2 项国家发明专利，均处于实审阶段。",
          tag: "SLAM · 路径规划 · 发明专利实审",
        },
        {
          slug: "fpga-hardware",
          title: "基于 Gowin FPGA 的多协议总线转换与软硬件一体化系统",
          subtitle: "底层工业通信总线桥接与机电一体化架构设计",
          description:
            "针对智能仪器多源传感器协同中的异步通信瓶颈，设计并研发了一款基于高云 FPGA 芯片的硬件数据转换中心，实现了 USB、UART、SPI、I2C 等多种工业通信协议的高速无缝互转，获嵌入式芯片与系统设计大赛全国奖项。并主导了多自由度智能机器人的机电一体化、Solidworks 运动学建模及三维构型设计。",
          tag: "FPGA 开发 · 总线桥接 · 机电一体化",
        },
      ],
    },
    focus: {
      cards: [
        {
          label: "研究兴趣",
          title: "物理机理约束下的具身智能",
          text:
            "我更关心那些不仅能提升感知指标，还能够保持物理含义、支持运动学/动力学可解释性分析，并能实现高频闭环决策的智能机器人控制与边缘部署方案。",
        },
        {
          label: "当前重点",
          title: "FPGA的高速通信、多源融合SLAM算法、边缘端目标检测",
          text:
            "近期工作聚焦于FPGA的高速通信总线桥接架构、点线特征多源融合建图系统和基于双因子耦合动态权重优化的路径规划算法，以及深度神经网络在低功耗端侧设备上的极限压缩与硬件加速。",
        },
        {
          label: "长期目标",
          title: "软硬协同的自主感知测控系统",
          text:
            "致力于构建具备敏锐环境感知、自主轨迹规划与持续闭环进化能力的嵌入式微纳仪器与智能系统，并最终服务于真实的无人机群、四足/人形机器人及Heterogeneous（异构）多智能体协同场景。",
        },
      ],
    },
    contact: {
      label: "联系",
      title: "期待与追求卓越的团队同行。",
      desc:
        "欢迎交流学术科研、工程项目探讨，以及关于机器人技术、智能测控仪器及智能制造相关的话题。",
      email: "发送邮件",
      github: "GitHub个人主页",
      gitee: "Gitee项目主页",
    },
    langButton: "EN",
    orientationLabel: "研究导向",
    orientationTitle: "算法不只是拟合离散数据，更要紧密服务于真实的物理、机器人与智能感知仪 器系统。",
    orientationText: "我致力于探索多源多模态感知数据、物理演化机理与复杂工程决策的闭环连接。相较于纯软件层面的算法仿真，我更关注如何将深度感知、位姿估计与动态规划模型，有机实装于算力受限的边缘芯片（如 TensorRT、FPGA 软核）中，实现微秒级的低延迟闭环控制，让计算智能真正赋能于具身机器人与自主系统。",
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      focus: "Focus",
      contact: "Contact",
    },
    hero: {
      badge: "Wang Pengcheng · Academic Homepage",
      title1: "Hardware-Software Co-Design",
      title2: "For Robotic Autonomy & Edge Perception",
      desc:
        "Focused on multi-sensor fusion SLAM, edge AI extreme acceleration, autonomous robotic systems, and multi-protocol electronic instrument design.",
      chips: [
        "Robotics & Autonomy",
        "Edge Acceleration (TensorRT)",
        "Multi-sensor SLAM",
        "FPGA / Embedded System",
      ],
    },
    about: {
      label: "About",
      title: "Where engineering hardware, edge computing, and physical reasoning meet.",
      p1:
        "My research interests lie at the intersection of Embodied AI, edge computing, and smart perception instruments. During my research practices, I am rarely satisfied with merely running neural networks on heavy GPU servers. Instead, I focus on how to compress, quantize, and accelerate advanced vision and control strategies to fit them into resource-constrained edge nodes like FPGAs and micro-controllers.",
      p2:
        "Serving as the principal developer for multiple mechatronic and embedded projects, I possess full-stack capabilities ranging from low-level communication bridges (USB/UART/SPI/I2C) to high-level web-based inference platforms. I believe outstanding modern system automation stems from a masterful balance of physical priors, solid mechatronic skills, and cutting-edge AI.",
    },
    projects: {
      label: "Selected Projects",
      title: "What I am building now.",
      desc:
        "These projects reflect my current interest in solving real engineering problems with computational intelligence.",
      more: "View details",
      items: [
        {
          slug: "drone-vision",
          title: "DroneVisionWeb: UAV Inference Platform",
          subtitle:
            "Lightweight edge deployment powered by TensorRT Engine",
          description:
            "Addressed the severe computing resource limits in aerial drones using YOLOv12 models. Achieved extreme model pruning and quantization via TensorRT (final compiled size: 41.9MB). Constructed a full-stack platform featuring interactive HTML5/Canvas rendering and real-time video stream backend runners.",
          tag: "Vision · Edge AI · Full-Stack Integration",
        },
        {
          slug: "sensor-fusion-slam",
          title: "Autonomous Navigation Robot via Multi-Sensor Fusion",
          subtitle:
            "Dynamic weight adjustment scheme for DWA & A* integration",
          description:
            "Orchestrated the navigation algorithm design for robots in unstructured environments. Proposed a 'Dual-Factor Coupled Dynamic Weight Adjustment' mechanism for the DWA path planning algorithm to handle dynamic obstacles. Filed 2 National Invention Patents (currently under substantive examination).",
          tag: "SLAM · Path Planning · Inventions Under Review",
        },
        {
          slug: "fpga-hardware",
          title: "FPGA-Based Universal Multi-Protocol Bus System",
          subtitle:
            "Low-level signal conditioning & mechatronic structural verification",
          description:
            "Developed a high-speed data router utilizing a Gowin FPGA board to resolve asynchronous communication bottlenecks in multi-modal sensors. Successfully integrated real-time protocol switching among USB, UART, SPI, and I2C, winning national awards. Orchestrated the complete kinematic modeling and mechatronic design for multi-DOF robots.",
          tag: "Gowin FPGA · Bus Multiplexing · Mechatronics",
        },
      ],
    },
    focus: {
      cards: [
        {
          label: "Research Interest",
          title: "Embodied AI under Physical Constraints",
          text:
            "I am especially interested in intelligent robotic control and edge deployment strategies that not only improve perception accuracy but also preserve kinematic/dynamic interpretability for high-frequency closed-loop decision making.",
        },
        {
          label: "Current Focus",
          title: "High-Speed FPGA Comms, Multi-Modal SLAM, & Edge AI Detection",
          text:
            "My recent work spans high-speed FPGA communication bus bridging architectures, point-line feature fusion SLAM, heuristic path planning optimization with dual-factor coupled dynamic weight adjustment, and neural network extreme compression/acceleration on power-constrained embedded engines.",
        },
        {
          label: "Long-term Goal",
          title: "Hardware-Software Co-Design for Autonomy",
          text:
            "I hope to build smart perception systems and embedded instrumentation with microsecond-level responsive loops, eventually rendering full autonomy for quadrupeds, unmanned swarms, and heterogeneous multi-agent coordination.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let’s build something extraordinary.",
      desc:
        "I am always open to academic collaboration, engineering projects, and conversations about intelligent manufacturing, robotics, and learning-based smart instruments.",
      email: "Email Me",
      github: "GitHub",
      gitee: "Gitee",
    },
    langButton: "中",
    orientationLabel: "Research Orientation",
    orientationTitle:
      "Learning algorithms should do more than fit discrete data — they must serve as the brain for real-world physical and robotic architectures.",
    orientationText:
      "I am dedicated to exploring the closed-loop connection between multi-modal perception data, physical constraints, and engineering decisions. Rather than relying solely on high-level software simulations, my passion lies in optimizing deep perception, SLAM, and dynamic planning models onto power-constrained edge hardware (e.g., TensorRT, FPGA soft cores). My goal is to achieve microsecond-level, low-latency control loops that truly empower autonomous robotic systems.",
  },
} as const;

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("homepage-lang");
      if (saved === "zh" || saved === "en") {
        setLang(saved);
      } else {
        const browserLang = navigator.language.toLowerCase();
        setLang(browserLang.startsWith("zh") ? "zh" : "en");
      }
    } catch {
      setLang("en");
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem("homepage-lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    } catch {}
  }, [lang, ready]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = content[lang];

  const toggleLanguage = () => {
    setLang((prev) => (prev === "zh" ? "en" : "zh"));
  };

  return (
    <main className="min-h-screen scroll-smooth bg-black text-white selection:bg-white selection:text-black">
      {/* 绝对中轴对称的悬浮变色胶囊导航栏 */}
      <header className="fixed inset-x-0 top-0 z-50 transition-all duration-500">
        <div className="mx-auto max-w-7xl px-4 pt-4 md:px-8">
          <div
            className={`relative flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 backdrop-blur-xl ${
              scrolled
                ? "border border-black/10 bg-white/90 shadow-lg"
                : "border border-white/10 bg-white/5"
            }`}
          >
            {/* 左侧区域 */}
            <div className="flex my-auto">
              <a
                href="#top"
                className={`text-sm font-medium uppercase tracking-[0.16em] transition-all duration-300 flex items-center gap-1.5 ${
                  scrolled ? "text-black" : "text-white"
                }`}
              >
                <span>WPC</span>
                <span className={scrolled ? "text-black/20" : "text-white/20"}>/</span>
                <span className={`text-xs tracking-[0.12em] font-light transition-all duration-500 ${scrolled ? "text-black/60" : "text-white/50"}`}>
                  {scrolled ? "AUTONOMY" : "RESEARCH"}
                </span>
              </a>
            </div>

            {/* 中央区域：绝对定位绝对居中 */}
            <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 md:flex">
              <a
                href="#about"
                className={`text-sm tracking-wide font-medium transition-all duration-300 ${
                  scrolled
                    ? "text-black/60 hover:text-black hover:scale-105"
                    : "text-white/60 hover:text-white hover:scale-105"
                }`}
              >
                {t.nav.about}
              </a>
              <a
                href="#projects"
                className={`text-sm tracking-wide font-medium transition-all duration-300 ${
                  scrolled
                    ? "text-black/60 hover:text-black hover:scale-105"
                    : "text-white/60 hover:text-white hover:scale-105"
                }`}
              >
                {t.nav.projects}
              </a>
              <a
                href="#focus"
                className={`text-sm tracking-wide font-medium transition-all duration-300 ${
                  scrolled
                    ? "text-black/60 hover:text-black hover:scale-105"
                    : "text-white/60 hover:text-white hover:scale-105"
                }`}
              >
                {t.nav.focus}
              </a>
              <a
                href="#contact"
                className={`text-sm tracking-wide font-medium transition-all duration-300 ${
                  scrolled
                    ? "text-black/60 hover:text-black hover:scale-105"
                    : "text-white/60 hover:text-white hover:scale-105"
                }`}
              >
                {t.nav.contact}
              </a>
            </nav>

            {/* 右侧区域 */}
            <div className="flex my-auto">
              <button
                type="button"
                onClick={toggleLanguage}
                className={`rounded-full px-4 py-2 text-xs font-mono font-bold transition-all duration-500 cursor-pointer ${
                  scrolled
                    ? "bg-black text-white hover:bg-black/85 shadow-sm"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {t.langButton}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero 屏 */}
      <section
        id="top"
        className="relative overflow-hidden px-6 pt-32 md:px-10 md:pt-40 min-h-screen flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-black" />

        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
        >
          <source src="/hero-video.webm" type="video/webm" />
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-white/8 backdrop-blur-md" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_42%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/5 to-black/70" />
        <div className="absolute inset-x-8 top-8 h-24 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-6 text-sm uppercase tracking-[0.26em] text-white/60">
              {t.hero.badge}
            </p>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
              {t.hero.title1}
              <br className="hidden md:block" />
              {t.hero.title2}
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/80 md:text-lg">
              {t.hero.desc}
            </p>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
              {t.hero.chips.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/80 backdrop-blur md:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-6xl rounded-[2.5rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl md:mt-24 md:p-6">
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] p-8 md:p-14">
              <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-white/50">
                    {t.orientationLabel}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                    {t.orientationTitle}
                  </h2>
                </div>
                <div className="flex items-end">
                  <p className="text-base leading-8 text-white/80 md:text-lg">
                    {t.orientationText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-28 border-t border-white/10 bg-[#0a0a0a]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">
              {t.about.label}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              {t.about.title}
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-white/70 md:text-lg">
              {t.about.p1}
            </p>
            <p className="mt-6 text-base leading-8 text-white/70 md:text-lg">
              {t.about.p2}
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-28 bg-white text-black">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.24em] text-black/45">
              {t.projects.label}
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              {t.projects.title}
            </h2>
            <p className="mt-6 text-base leading-8 text-black/65 md:text-lg">
              {t.projects.desc}
            </p>
          </div>

          <div className="mt-14 grid gap-6">
            {t.projects.items.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}/${lang}`}>
                <div className="group cursor-pointer rounded-[2rem] border border-black/10 bg-[#f5f5f7] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10">
                  <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
                    <div>
                      <p className="text-sm text-black/45">{project.tag}</p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-lg text-black/70">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between">
                      <p className="text-base leading-8 text-black/65">
                        {project.description}
                      </p>
                      <div className="mt-6 text-sm font-medium text-black/55 transition group-hover:text-black">
                        {t.projects.more} →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="focus" className="scroll-mt-28 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-6 md:grid-cols-3">
            {t.focus.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  {card.label}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{card.title}</h3>
                <p className="mt-4 leading-8 text-white/70">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 核心交互区：优化按钮尺寸后的高定组件 */}
      <section
        id="contact"
        className="scroll-mt-28 border-t border-white/10 bg-black"
      >
        <div className="mx-auto max-w-5xl px-6 py-20 text-center md:px-10 md:py-28">
          <p className="text-sm uppercase tracking-[0.24em] text-white/45">
            {t.contact.label}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            {t.contact.desc}
          </p>

          {/* 尺寸提纯：通过 flex 居中排列并限定按钮宽度为 w-44，实现极为克制的精致比例 */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto">
            <a
              href="mailto:wpc3386367947@163.com"
              className="w-44 rounded-full bg-white py-3.5 text-sm font-medium text-black transition hover:scale-[1.02] flex items-center justify-center shadow-md cursor-pointer"
            >
              {t.contact.email}
            </a>
            <a
              href="https://github.com/XRZY968"
              target="_blank"
              rel="noreferrer"
              className="w-44 rounded-full border border-white/20 bg-white/5 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              {t.contact.github}
            </a>
            <a
              href="https://gitee.com/peng-xrzy"
              target="_blank"
              rel="noreferrer"
              className="w-44 rounded-full border border-white/20 bg-white/5 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              {t.contact.gitee}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}