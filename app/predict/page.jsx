"use client";
import React, { useState, useTransition } from 'react';

// --- SERVER ACTION ---
async function analyzeEmployeeAction(formData) {
  // Simulate a call to your Python/SQLAlchemy backend
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    retention_plan: [
      "Proposer 2 jours de télétravail",
      "Réévaluer la charge de déplacement",
      "Plan de formation personnalisé"
    ],
    churn_probability: 0.82,
    churn_category: "CRITICAL RISK"
  };
}

export default function EmployeePage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState(null);

  const handleAction = (formData) => {
    startTransition(async () => {
      const data = await analyzeEmployeeAction(formData);
      setResult(data);
      

      const formObject = Object.fromEntries(formData.entries());

      console.log("FORM DATA:", formObject);
    });
  };

  const inputStyle = "w-full bg-black border border-emerald-900/50 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 text-emerald-50 rounded-md p-2 text-sm outline-none transition-all placeholder:text-zinc-800";
  const labelStyle = "block mb-1.5 text-[10px] font-bold text-emerald-700 uppercase tracking-widest";

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-400 p-4 font-mono selection:bg-emerald-500 selection:text-black">
      {/* Matrix-style background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0f170f_1px,transparent_1px),linear-gradient(to_bottom,#0f170f_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end border-b border-emerald-900/40 pb-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-emerald-500 tracking-tighter flex items-center gap-3">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
              </svg>
              RETENTION_ENGINE_v1.0
            </h1>
            <p className="text-[11px] text-emerald-800 uppercase mt-1 tracking-widest">Neural Network Predictive Attrition Model</p>
          </div>
        </div>

        <form action={handleAction} className="grid lg:grid-cols-12 gap-10">
          {/* Main Form Area */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Identity Group */}
            <section className="bg-zinc-950/40 border border-zinc-900 p-6 rounded-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 p-2 opacity-10">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
               </div>
               <h3 className="text-emerald-500 text-xs font-bold mb-6 flex items-center gap-2 italic tracking-widest border-b border-emerald-900/20 pb-2">
                01 // PERSONAL_METRICS
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className={labelStyle}>Age</label>
                  <input name="Age" type="number" placeholder="24" className={inputStyle} required />
                </div>
                <div>
                  <label className={labelStyle}>Gender</label>
                  <select name="Gender" className={inputStyle}>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label className={labelStyle}>Marital Status</label>
                  <select name="MaritalStatus" className={inputStyle}>
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Career Group */}
            <section className="bg-zinc-950/40 border border-zinc-900 p-6 rounded-lg">
              <h3 className="text-emerald-500 text-xs font-bold mb-6 flex items-center gap-2 italic tracking-widest border-b border-emerald-900/20 pb-2">
                02 // CAREER_DYNAMICS
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={labelStyle}>Job Role</label>
                  <select name="JobRole" className={inputStyle}>
                    <option>Sales Executive</option>
                    <option>Research Scientist</option>
                    <option>Laboratory Technician</option>
                    <option>Manager</option>
                  </select>
                </div>
                <div>
                  <label className={labelStyle}>Department</label>
                  <select name="Department" className={inputStyle}>
                    <option>Sales</option>
                    <option>Research & Development</option>
                    <option>Human Resources</option>
                  </select>
                </div>
                <div>
                  <label className={labelStyle}>Monthly Income</label>
                  <input name="MonthlyIncome" type="number" placeholder="Value in USD" className={inputStyle} />
                </div>
                <div>
                  <label className={labelStyle}>Business Travel</label>
                  <select name="BusinessTravel" className={inputStyle}>
                    <option>Non-Travel</option>
                    <option>Travel_Rarely</option>
                    <option>Travel_Frequently</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Satisfaction Index */}
            <section className="bg-zinc-950/40 border border-zinc-900 p-6 rounded-lg">
              <h3 className="text-emerald-500 text-xs font-bold mb-6 flex items-center gap-2 italic tracking-widest border-b border-emerald-900/20 pb-2">
                03 // PSYCHOMETRIC_ARRAY
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {["EnvironmentSatisfaction", "JobInvolvement", "JobSatisfaction", "WorkLifeBalance", "PerformanceRating", "RelationshipSatisfaction"].map((field) => (
                  <div key={field}>
                    <label className="block mb-1 text-[9px] text-emerald-800 uppercase font-bold">{field.replace(/([A-Z])/g, ' $1')}</label>
                    <input name={field} type="number" min="1" max="4" className={inputStyle} defaultValue="3" />
                  </div>
                ))}
              </div>
            </section>

            <button 
              disabled={isPending}
              className="group relative w-full overflow-hidden bg-emerald-600 py-5 font-black text-black uppercase tracking-[0.3em] text-sm transition-all hover:bg-emerald-400 disabled:bg-zinc-900 disabled:text-zinc-700"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {isPending ? "COMPUTING..." : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                    PROCESS_DATA
                  </>
                )}
              </span>
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
                <div className="relative h-full w-12 bg-white/20" />
              </div>
            </button>
          </div>

          {/* Results Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-10 bg-black border border-emerald-500/30 rounded-lg p-8 min-h-[500px] flex flex-col shadow-[0_0_50px_-12px_rgba(16,185,129,0.15)]">
              <h2 className="text-emerald-500 text-xs font-bold flex items-center gap-2 mb-8 tracking-tighter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
                AI_DIAGNOSTIC_OUTPUT
              </h2>

              {isPending ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 border-b-2 border-emerald-500 rounded-full animate-spin mb-6"></div>
                  <p className="text-[10px] tracking-widest text-emerald-500 animate-pulse">EXTRACTING_PATTERNS</p>
                </div>
              ) : result ? (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
                  <div className="text-center relative">
                    <div className="absolute -inset-4 bg-emerald-500/5 blur-2xl rounded-full" />
                    <span className="text-[10px] text-zinc-600 uppercase block mb-2 tracking-[0.2em]">Churn Risk Score</span>
                    <span className="text-7xl font-black text-emerald-500 leading-none tracking-tighter">
                      {Math.round(result.churn_probability * 100)}%
                    </span>
                    <div className="mt-6 inline-block py-1 px-4 bg-emerald-500 text-black text-[10px] font-black uppercase tracking-widest">
                      {result.churn_category}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-emerald-900/30">
                    <h4 className="text-[10px] text-emerald-700 font-bold mb-6 flex items-center gap-2 uppercase italic">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      Retention Strategy
                    </h4>
                    <ul className="space-y-4">
                      {result.retention_plan.map((step, idx) => (
                        <li key={idx} className="text-xs text-zinc-400 flex gap-4 p-4 bg-zinc-950 border border-zinc-900 rounded-sm hover:border-emerald-900 transition-colors">
                          <span className="text-emerald-500 font-black">#0{idx+1}</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                  <p className="text-[9px] mt-4 text-center tracking-[0.3em] font-bold">AWAITING_DATA_INGESTION</p>
                </div>
              )}
              
              
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}