"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ orgName: "", boardGaps: "", desiredSkills: "", governanceExperience: "", diversityGoals: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.orgName || !form.boardGaps) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "board-recruitment", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(105deg, 70%, 45%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Board Recruitment Strategy Builder</h1>
          <p className="text-gray-400 mt-1">Design a strategic board recruitment pipeline for your nonprofit</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Organization Name *</label>
            <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="e.g. Urban Arts Foundation" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Current Board Gaps *</label>
            <textarea name="boardGaps" value={form.boardGaps} onChange={handleChange} rows={2} placeholder="What gaps exist on your board? (e.g. no finance expertise, need younger voices, lack geographic diversity)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition resize-none" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Desired Skills & Expertise</label>
            <textarea name="desiredSkills" value={form.desiredSkills} onChange={handleChange} rows={2} placeholder="What skills does the board need? (e.g. CFO/finance, legal, HR, fundraising, marketing, technology)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Governance Experience Level</label>
              <select name="governanceExperience" value={form.governanceExperience} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition">
                <option value="">Select level...</option>
                <option>Experienced Board Members Only</option>
                <option>Mixed (some experienced, some new)</option>
                <option>Open to First-Time Board Members</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Diversity Goals</label>
              <textarea name="diversityGoals" value={form.diversityGoals} onChange={handleChange} rows={2} placeholder="What diversity dimensions are priorities? (race, age, gender, geography, professional background)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition resize-none" />
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(105deg, 70%, 45%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Building Strategy..." : "Build Board Recruitment Strategy"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(105deg, 70%, 45%)" }}>Recruitment Strategy</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
