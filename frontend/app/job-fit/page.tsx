
"use client";

import { useState } from "react";

type JobAnalysis = {
  overall_assessment: string;
  strengths: string[];
  gaps: string[];
  project_analysis: string[];
  recruiter_note: string;

  role_summary: string;

  required_skills: string[];
  preferred_skills: string[];

  matched_skills: string[];
  missing_skills: string[];

  matched_required: string[];
  missing_required: string[];

  matched_preferred: string[];
  missing_preferred: string[];

  match_percentage: number;

  relevant_projects: string[];
  matched_evidence: Record<string, string[]>;

  limitations: string[];
};

export default function JobFitPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [result, setResult] = useState<JobAnalysis | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeJob() {
    if (!jobDescription.trim() && !file) {
      setError("Please paste a job description or upload a file.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      let response;

      // File upload
      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/analyze-job/upload`,
          {
            method: "POST",
            body: formData,
          }
        );
      }

      // Pasted job description
      else {
        response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/analyze-job`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              job_description: jobDescription,
            }),
          }
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to analyze job description."
        );
      }

      setResult(data);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#101525] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <a
          href="/"
          className="text-xl font-black tracking-widest text-[#b5f36b]"
        >
          CHAKSHU.DEV
        </a>

        <a
          href="/"
          className="text-sm text-gray-400 hover:text-[#b5f36b]"
        >
          ← BACK TO HOME
        </a>
      </nav>

      {/* HEADER */}
      <section className="mx-auto max-w-5xl px-6 py-16">

        <p className="font-mono text-sm text-[#b5f36b]">
          // INTERACTIVE ZONE 02
        </p>

        <h1 className="mt-4 text-4xl font-black md:text-5xl">
          CHECK JOB FIT
        </h1>

        <p className="mt-5 max-w-2xl leading-7 text-gray-400">
          Have a job description? Let my AI analyze its requirements
          and compare them with my skills, projects and education.
        </p>

        {/* INPUT CARD */}
        <div className="mt-12 border border-white/10 bg-[#171f32] p-6 md:p-8">

          <h2 className="text-xl font-bold">
            ENTER JOB DESCRIPTION
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Paste the job description or upload a document.
          </p>

          {/* TEXTAREA */}
          <textarea
            value={jobDescription}
            onChange={(e) => {
              setJobDescription(e.target.value);
              setFile(null);
            }}
            placeholder="Paste the complete job description here..."
            disabled={loading}
            className="mt-6 min-h-64 w-full resize-y border border-white/10 bg-[#101525] p-5 text-sm leading-7 text-white outline-none placeholder:text-gray-600 focus:border-[#b5f36b]"
          />

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="font-mono text-xs text-gray-500">
              OR UPLOAD FILE
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* FILE UPLOAD */}
          <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-white/30 p-8 text-center transition hover:border-[#b5f36b]">

            <span className="text-3xl">📄</span>

            <span className="mt-4 font-bold">
              {file ? file.name : "Choose a job description file"}
            </span>

            <span className="mt-2 text-xs text-gray-500">
              PDF, DOCX or TXT
            </span>

            <input
              type="file"
              accept=".pdf,.docx,.txt"
              disabled={loading}
              className="hidden"
              onChange={(e) => {
                const selectedFile = e.target.files?.[0] || null;
                setFile(selectedFile);
                setJobDescription("");
                setError("");
              }}
            />
          </label>

          {file && (
            <button
              onClick={() => setFile(null)}
              className="mt-3 text-sm text-red-400 hover:text-red-300"
            >
              Remove selected file
            </button>
          )}

          {/* ERROR */}
          {error && (
            <p className="mt-5 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* SUBMIT */}
          <button
            onClick={analyzeJob}
            disabled={loading || (!jobDescription.trim() && !file)}
            className="mt-8 w-full bg-[#b5f36b] px-6 py-4 font-black text-black transition hover:bg-[#a2df58] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "ANALYZING..." : "ANALYZE JOB DESCRIPTION →"}
          </button>

        </div>

        {/* RESULTS */}
        {result && (
          <section className="mt-16">

            <p className="font-mono text-sm text-[#b5f36b]">
              // ANALYSIS COMPLETE
            </p>

            <h2 className="mt-3 text-3xl font-black">
              YOUR RESULTS
            </h2>

            {/* MATCH SCORE */}
            <div className="mt-8 border border-[#b5f36b]/40 bg-[#171f32] p-8">

              <p className="font-mono text-sm text-gray-400">
                OVERALL MATCH
              </p>

              <p className="mt-4 text-6xl font-black text-[#b5f36b]">
                {result.match_percentage}%
              </p>

              <div className="mt-6 h-3 overflow-hidden bg-[#101525]">
                <div
                  className="h-full bg-[#b5f36b] transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, result.match_percentage)
                    )}%`,
                  }}
                />
              </div>

              <p className="mt-5 leading-7 text-gray-300">
                {result.overall_assessment}
              </p>

            </div>

            {/* ROLE SUMMARY */}
            <div className="mt-8 border border-white/10 bg-[#171f32] p-7">
              <h3 className="text-xl font-bold">ROLE SUMMARY</h3>

              <p className="mt-4 leading-7 text-gray-400">
                {result.role_summary}
              </p>
            </div>

            {/* STRENGTHS AND GAPS */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div className="border border-white/10 bg-[#171f32] p-7">
                <h3 className="text-xl font-bold text-[#b5f36b]">
                  STRENGTHS
                </h3>

                <ul className="mt-5 space-y-4">
                  {result.strengths.map((item, index) => (
                    <li key={index} className="text-sm leading-7 text-gray-300">
                      <span className="mr-2 text-[#b5f36b]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/10 bg-[#171f32] p-7">
                <h3 className="text-xl font-bold text-red-400">
                  GAPS
                </h3>

                <ul className="mt-5 space-y-4">
                  {result.gaps.map((item, index) => (
                    <li key={index} className="text-sm leading-7 text-gray-300">
                      <span className="mr-2 text-red-400">!</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* SKILL BREAKDOWN */}
            <div className="mt-8 border border-white/10 bg-[#171f32] p-7">
              <h3 className="text-xl font-bold">
                SKILL BREAKDOWN
              </h3>

              <div className="mt-6 grid gap-8 md:grid-cols-2">

                <div>
                  <h4 className="mb-4 font-mono text-sm text-[#b5f36b]">
                    REQUIRED SKILLS
                  </h4>

                  {result.required_skills.map((skill) => (
                    <div
                      key={skill}
                      className="mb-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-300">{skill}</span>

                      <span className={
                        result.matched_required.includes(skill)
                          ? "text-[#b5f36b]"
                          : "text-red-400"
                      }>
                        {result.matched_required.includes(skill)
                          ? "MATCHED"
                          : "NO EVIDENCE"}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="mb-4 font-mono text-sm text-[#b5f36b]">
                    PREFERRED SKILLS
                  </h4>

                  {result.preferred_skills.map((skill) => (
                    <div
                      key={skill}
                      className="mb-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="text-gray-300">{skill}</span>

                      <span className={
                        result.matched_preferred.includes(skill)
                          ? "text-[#b5f36b]"
                          : "text-red-400"
                      }>
                        {result.matched_preferred.includes(skill)
                          ? "MATCHED"
                          : "NO EVIDENCE"}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* PROJECT ANALYSIS */}
            <div className="mt-8 border border-white/10 bg-[#171f32] p-7">
              <h3 className="text-xl font-bold">
                PROJECT ANALYSIS
              </h3>

              <ul className="mt-5 space-y-4">
                {result.project_analysis.map((item, index) => (
                  <li key={index} className="text-sm leading-7 text-gray-300">
                    <span className="mr-2 text-[#b5f36b]">▸</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 font-mono text-sm text-[#b5f36b]">
                RELEVANT PROJECTS
              </h4>

              <div className="mt-4 flex flex-wrap gap-3">
                {result.relevant_projects.map((project) => (
                  <span
                    key={project}
                    className="border border-[#b5f36b]/30 px-4 py-2 text-sm text-[#b5f36b]"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>

            {/* RECRUITER NOTE */}
            <div className="mt-8 border border-white/10 bg-[#171f32] p-7">
              <h3 className="text-xl font-bold">
                RECRUITER NOTE
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {result.recruiter_note}
              </p>
            </div>

            {/* LIMITATIONS */}
            <div className="mt-8 border border-white/10 p-7">
              <h3 className="font-bold">IMPORTANT LIMITATIONS</h3>

              <ul className="mt-4 space-y-2">
                {result.limitations.map((item, index) => (
                  <li key={index} className="text-sm text-gray-500">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

          </section>
        )}

      </section>
    </main>
  );
}
