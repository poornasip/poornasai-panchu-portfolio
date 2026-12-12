"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [mentorProgress, setMentorProgress] = useState(0);

  
  const tasks = [
    "Imaging Device...",
    "Scanning File System...",
    "Analyzing Browser Artifacts...",
    "Reviewing Network Traffic...",
    "Generating Investigation Report...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const command =
      "PS C:\\Investigation> Analyze-Logs";
  
    let index = 0;
  
    const interval = setInterval(() => {
      setTypedText(command.slice(0, index + 1));
  
      index++;
  
      if (index > command.length) {
        clearInterval(interval);
      }
    }, 70);
  
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
  
      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;
  
      const percent =
        docHeight > 0
          ? Math.round(
              (scrollTop / docHeight) * 100
            )
          : 0;
  
      setScrollProgress(percent);
    };

    
  
    window.addEventListener(
      "scroll",
      handleScroll
    );
  
    handleScroll();
  
    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);


  useEffect(() => {
  const interval = setInterval(() => {
    setMentorProgress((prev) =>
      prev >= 100 ? 0 : prev + 1
    );
  }, 60);

  return () => clearInterval(interval);
}, []);


  const task =
    progress < 20
      ? tasks[0]
      : progress < 40
      ? tasks[1]
      : progress < 60
      ? tasks[2]
      : progress < 80
      ? tasks[3]
      : tasks[4];

  return (
    <main
      className="min-h-screen text-white"
      style={{ backgroundColor: "#131925" }}
    >
      {/* Navigation */}
      <nav
  className="sticky top-0 z-50 flex justify-between items-center px-10 py-6 backdrop-blur-md"
  style={{
    backgroundColor: "rgba(19, 25, 37, 0.85)",
    borderBottom: "1px solid #3F5277",
  }}
>
        <h1 className="text-xl font-bold">
          Poornasai Panchumarthi
        </h1>

        <div className="flex items-center gap-10">

  <div className="flex gap-8 text-sm">
    <a href="#about">About Me</a>
    <a href="#ism">About ISM</a>
    <a href="#research">Research</a>
    <a href="#mentorship">Mentorship</a>
    <a href="#projects">Projects</a>
  </div>
  <div
  className="h-10"
  style={{
    borderLeft: "1px solid #3F5277",
  }}
/>
  <div className="text-right">
    <p
      className="text-xs uppercase"
      style={{ color: "#BCC6DB" }}
    >
      Investigation
    </p>

    <p
      className="font-bold"
      style={{ color: "#5771A5" }}
    >
      {scrollProgress}%
    </p>
  </div>

</div>
{/* Progress Bar Background */}
<div
  className="absolute bottom-0 left-0 w-full h-[3px]"
  style={{
    backgroundColor: "#2A344A",
  }}
>
  <div
    className="h-full transition-all duration-300"
    style={{
      width: `${scrollProgress}%`,
      backgroundColor: "#5771A5",
    }}
  />
</div>
      </nav>


      {/* Hero */}
      <section className="max-w-7xl mx-auto px-10 pt-24 pb-32">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="flex justify-center">
  <div className="w-full max-w-xl">

    {/* Monitor */}
<div
  className="rounded-2xl p-6 shadow-2xl"
  style={{
    backgroundColor: "#0B0F17",
    border: "8px solid #2A344A",
    minHeight: "320px",
  }}
>
  {/* Window Header */}
  <div
    className="flex gap-2 mb-4 pb-3"
    style={{
      borderBottom: "1px solid #2A344A",
    }}
  >
    <div className="w-3 h-3 rounded-full bg-red-400" />
    <div className="w-3 h-3 rounded-full bg-yellow-400" />
    <div className="w-3 h-3 rounded-full bg-green-400" />
  </div>

  <div
    className="font-mono text-sm leading-7"
    style={{ color: "#BCC6DB" }}
  >
    <p style={{ color: "#5771A5" }}>
      Windows PowerShell
    </p>

    <br />

    <p style={{ color: "#5771A5" }}>
  {typedText}
  <span className="animate-pulse">
    █
  </span>
</p>

<p>Investigation Initialized</p>

<p>Device Scan Complete</p>

<p>Browser Artifacts Located</p>

<p>Network Logs Imported</p>
  </div>
</div>
{/* Monitor Stand */}
    <div
      className="mx-auto"
      style={{
        width: "40px",
        height: "50px",
        backgroundColor: "#2A344A",
      }}
    />

    {/* Monitor Base */}
    <div
      className="mx-auto rounded-full"
      style={{
        width: "160px",
        height: "20px",
        backgroundColor: "#2A344A",
      }}
    />

    {/* Keyboard */}
    <div className="flex justify-center mt-6">
      <div
        className="grid grid-cols-12 gap-1 p-3 rounded-xl"
        style={{
          backgroundColor: "#1F283A",
        }}
      >
        {[...Array(36)].map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-sm transition-colors duration-300 ${
              i === progress % 36 ||
              i === (progress + 1) % 36 ||
              i === (progress + 2) % 36
                ? "bg-blue-400"
                : "bg-slate-700"
            }`}
          />
        ))}
      </div>
    </div>

  </div>
</div>

          {/* Hero Content */}
          <div>
            <p
              className="uppercase tracking-[0.4em] mb-6"
              style={{ color: "#5771A5" }}
            >
              DIGITAL FORENSICS
            </p>

            <h1 className="text-7xl font-bold mb-6">
              Poornasai
              <br />
              Panchumarthi
            </h1>

            <p
              className="text-xl max-w-xl mb-10"
              style={{ color: "#BCC6DB" }}
            >
              Investigating digital evidence,
              analyzing systems, and building
              technical solutions through research,
              mentorship, and hands-on projects.
            </p>

            <div className="flex gap-4">
              <a
  href="#research"
  className="px-6 py-3 rounded-lg inline-block"
  style={{
    backgroundColor: "#3F5277",
  }}
>
  Explore My Work
</a>

              <button
                className="px-6 py-3 rounded-lg border"
                style={{
                  borderColor: "#3F5277",
                }}
              >
                Contact
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* About Me */}
<section
  id="about"
  className="max-w-7xl mx-auto px-10 py-32"
>
  <div className="grid lg:grid-cols-2 gap-20 items-center">

  <div className="flex justify-center">
  <div className="relative">

    {/* Volume Buttons */}
    <div
      className="absolute -left-1 top-28 rounded-full"
      style={{
        width: "4px",
        height: "50px",
        backgroundColor: "#3F5277",
      }}
    />

    <div
      className="absolute -left-1 top-44 rounded-full"
      style={{
        width: "4px",
        height: "50px",
        backgroundColor: "#3F5277",
      }}
    />

    {/* Power Button */}
    <div
      className="absolute -right-1 top-36 rounded-full"
      style={{
        width: "4px",
        height: "70px",
        backgroundColor: "#3F5277",
      }}
    />

    {/* Phone Body */}
    <div
      className="p-3 rounded-[3rem] shadow-2xl"
      style={{
        backgroundColor: "#0B0F17",
        border: "2px solid #3F5277",
        width: "400px",
      }}
    >
      {/* Dynamic Island */}
      <div className="flex justify-center mb-3">
        <div
          className="rounded-full"
          style={{
            width: "120px",
            height: "22px",
            backgroundColor: "#000",
          }}
        />
      </div>

      {/* Screen */}
      <div
        className="rounded-[2.5rem] overflow-hidden"
        style={{
          height: "600px",
        }}
      >
        <img
          src="/me.jpg"
          alt="About Me"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</div>


    <div>
      <p
        className="uppercase mb-4"
        style={{ color: "#5771A5" }}
      >
        
      </p>

      <h2 className="text-5xl font-bold mb-8">
        About Me
      </h2>

      <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
        Hello, I'm Poornasai Panchumarthi! I am junior at Heritage High School pursuing the topic of Digital Forensics through the Independent Study and Mentorship program. I am driven by my core values of curiosity, passion, and service in order to make an impact on others’ lives. 
      </p>

      <div className="h-6" />

      <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
        Through my research, I aim to strengthen my technical skills, gain meaningful hands-on experiences, and engage with various professionals who can help me navigate my career path in digital forensics.
      </p>
    </div>

  </div>
</section>

{/* About ISM */}
<section
  id="ism"
  className="max-w-7xl mx-auto px-10 py-32"
>
  <div className="grid lg:grid-cols-2 gap-20 items-center">

    {/* Text */}
    <div>
      <p
        className="uppercase mb-4"
        style={{ color: "#5771A5" }}
      >
        
      </p>

      <h2 className="text-5xl font-bold mb-8">
        About ISM
      </h2>

      <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
        Independent Study and Mentorship (ISM) is an exciting, rigorous elective
offered at Frisco ISD high schools, designed for high-achieving juniors or
seniors.
 
      </p>
      <div className="h-6" />
      <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
Students interested in taking ISM must complete the application and interview process to be considered for the course. Once selected, students conduct research and interviews throughout the year on their chosen topic of study in order to select a mentor and gain real-world experience.
      </p>

      
    </div>

    {/* Laptop */}
    <div className="flex justify-center">
      <div className="relative">

        {/* Screen */}
        <div
          className="rounded-t-2xl p-3 shadow-2xl"
          style={{
            backgroundColor: "#0B0F17",
            border: "3px solid #3F5277",
            width: "550px",
          }}
        >
          {/* Webcam */}
          <div className="flex justify-center mb-2">
            <div
              className="rounded-full"
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: "#3F5277",
              }}
            />
          </div>

          {/* Screen */}
          <div
            className="overflow-hidden rounded-xl bg-black flex items-center justify-center"
            style={{ height: "320px" }}
          >
            <img
              src="/ism.jpg"
              alt="ISM"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>

        {/* Hinge */}
        <div
          className="mx-auto"
          style={{
            width: "100px",
            height: "8px",
            backgroundColor: "#2A344A",
          }}
        />

        {/* Laptop Base */}
        <div
          className="rounded-b-2xl"
          style={{
            width: "600px",
            height: "30px",
            backgroundColor: "#3F5277",
          }}
        >
          <div className="flex justify-center pt-2">
            <div
              className="rounded-full"
              style={{
                width: "120px",
                height: "8px",
                backgroundColor: "#2A344A",
              }}
            />
          </div>
        </div>

      </div>
    </div>

  </div>

  
</section>

{/* Research */}
<section
  id="research"
  className="max-w-7xl mx-auto px-10 py-32"
>
  <h2 className="text-5xl font-bold mb-8">
    Research
  </h2>

  <p
    className="text-lg leading-8 mb-16 max-w-4xl"
    style={{ color: "#BCC6DB" }}
  >
    In order to gain the sufficient knowledge over the topic of digital
    forensics, a considerable amount of research has been done to expand
    my understanding of the topic on various levels in the form of
    Research Assessments as shown below.
  </p>

  {/* ISM 1 */}
  <h3 className="text-3xl font-semibold mb-8">
    ISM 1
  </h3>

  <div className="grid md:grid-cols-4 gap-8 mb-20 text-center">

    <a
      href="https://docs.google.com/document/d/1_5XKMcJf8NMeF9EX4ZoO5Y_zr8sHHpTqtrisD38loEk/edit?pli=1&tab=t.0"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/ai.jpeg"
        alt="AI Implementation in Digital Forensics"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        AI Implementation in Digital Forensics
      </p>
    </a>

    <a
      href="https://docs.google.com/document/d/1ZQ8LIntqYZX0vKNnt_BozGkJ-c4cW5OpVCqxq9abisk/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/law.jpeg"
        alt="Digital Forensics in Law Enforcement"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        Digital Forensics in Law Enforcement
      </p>
    </a>

    <a
      href="https://docs.google.com/document/d/1WqzPk50QigjVDzpYrKuhYz77ipY_vkPzuSlmJEbCyTQ/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/darkweb.jpeg"
        alt="Dark Web and OSINT Investigation"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        Dark Web and OSINT Investigation
      </p>
    </a>

    <a
      href="https://docs.google.com/document/d/1hZyBsHqqQkVhkDQUH4CqeEdngR-c1Qp8M9l1oXDp_xA/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/hom.jpeg"
        alt="Digital Forensics and Homicide Investigation"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        Digital Forensics and Homicide Investigation
      </p>
    </a>

  </div>

  {/* ISM 2 */}
  <h3 className="text-3xl font-semibold mb-8">
    ISM 2
  </h3>

  <div className="grid md:grid-cols-2 gap-8 text-center">

    <a
      href="https://docs.google.com/document/d/1iFKrxD0Yjdb4sXlOOTawGRJmoQ9N3tCuSU59xi8fm8U/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/c.jpeg"
        alt="Digital Forensics and CSAM Cases"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        Digital Forensics and CSAM Cases
      </p>
    </a>

    <a
      href="https://docs.google.com/document/d/1kpUdd80I21ELcGVdSZnTftf6lpQ9yBVIlexiGSxlV1Y/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center"
    >
      <img
        src="/block.jpeg"
        alt="Blockchain and Cryptocurrency Forensics"
className="w-[220px] h-[220px] object-cover rounded-2xl shadow-xl hover:scale-105 transition"
      />
      <p className="mt-4">
        Blockchain and Cryptocurrency Forensics
      </p>
    </a>

  </div>
</section>

{/* Mentorship */}
<section
  id="mentorship"
  className="max-w-7xl mx-auto px-10 py-32"
>
  <h2 className="text-5xl font-bold mb-8">
    Mentorship
  </h2>

  <div
    className="rounded-2xl p-10 max-w-3xl mx-auto"
    style={{
      backgroundColor: "#1F283A",
      border: "1px solid #3F5277",
    }}
  >
    <p
      className="font-mono text-xl mb-6"
      style={{ color: "#5771A5" }}
    >
      Uploading Mentor Files...
    </p>

    <div
      className="h-4 rounded-full overflow-hidden"
      style={{
        backgroundColor: "#131925",
      }}
    >
      <div
        className="h-full transition-all"
        style={{
          width: `${mentorProgress}%`,
          backgroundColor: "#5771A5",
        }}
      />
    </div>

    <p
      className="mt-6 text-2xl font-mono"
      style={{ color: "#BCC6DB" }}
    >
      {mentorProgress}%
    </p>

    <p
      className="mt-4 font-mono"
      style={{ color: "#BCC6DB" }}
    >
      {mentorProgress < 25
        ? "Receiving Files..."
        : mentorProgress < 50
        ? "Processing Interviews..."
        : mentorProgress < 75
        ? "Analyzing Insights..."
        : "Preparing Mentorship Archive..."}
    </p>
  </div>
</section>

{/* Projects */}
<section
  id="projects"
  className="max-w-7xl mx-auto px-10 py-32"
>
  <h2 className="text-5xl font-bold mb-8">
    Projects
  </h2>
<p
        className="text-xl font-semibold"
        style={{ color: "#FFFFFF" }}
      >
            
      </p>
      <p
        className="text-xl font-semibold"
        style={{ color: "#FFFFFF" }}
      >
            
      </p>
<h3 className="text-3xl font-semibold mb-8">
    ISM 2 Original Work
  </h3>

  <div className="flex flex-wrap justify-center gap-8">

    <a
      href="https://docs.google.com/document/d/1QiJRTcb0Kaisn2NeQXtIe6LCLDptEQv6YEnSC6wSj_w/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="px-10 py-6 rounded-2xl text-center transition hover:scale-105"
      style={{
        backgroundColor: "#1F283A",
        border: "1px solid #3F5277",
        minWidth: "500px",
      }}
    >
      <p
        className="text-xl font-semibold"
        style={{ color: "#FFFFFF" }}
      >
        Original Work Proposal #1
      </p>

      <p
        className="text-sm mt-2"
        style={{ color: "#BCC6DB" }}
      >
        Standardized Field Digital Evidence Manual
      </p>
    </a>

    <a
      href="https://docs.google.com/document/d/1aIQ1hKDHMpmrwom735TCru1CeL5E0GQogFftqFzZfL8/edit?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="px-10 py-6 rounded-2xl text-center transition hover:scale-105"
      style={{
        backgroundColor: "#1F283A",
        border: "1px solid #3F5277",
        minWidth: "500px",
      }}
    >
      <p
        className="text-xl font-semibold"
        style={{ color: "#FFFFFF" }}
      >
        Original Work Proposal #2
      </p>

      <p
        className="text-sm mt-2"
        style={{ color: "#BCC6DB" }}
      >
        Home Lab - Testing Environment
      </p>
    </a>

  </div>

  {/* ISM 1 Original Work */}
<div className="mt-24">
  <h3 className="text-3xl font-semibold mb-8">
    ISM 1 Original Work
  </h3>

  <div className="grid lg:grid-cols-2 gap-16 items-center">

    {/* Image */}
<div className="flex justify-center">
  <a
    href="https://sites.google.com/k12.friscoisd.org/intro-to-digital-forensics/home"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/fin.jpeg"
      alt="ISM 1 Original Work"
      className="rounded-2xl shadow-xl w-full max-w-[500px] hover:scale-105 transition"
    />
  </a>
</div>

    {/* Description */}
    <div>
      <h4
        className="text-2xl font-semibold mb-4"
        style={{ color: "#5771A5" }}
      >
        Original Work
      </h4>

      <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
        Built an educational beginner digital forensics coursework for newbies getting into the field. There is a great demand for digital forensics/cybersecurity professionals in the industry today, but not enough preliminary training to become one, especially those with early interest. Therefore, this initial certification-like beginner coursework covering essential digital forensics topics and tools makes use of practice labs and module assessments to prepare for an entry career in the industry.
      </p>
    </div>

    <p
        className="text-lg leading-8"
        style={{ color: "#BCC6DB" }}
      >
        Click the image to view original work.
      </p>

  </div>
</div>

</section>

    </main>
    
  );
  
}