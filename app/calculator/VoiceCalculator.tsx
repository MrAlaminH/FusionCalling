"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Zap,
  BarChart3,
  Info,
  ShieldCheck,
  AlertCircle,
  Database,
  Server,
  Activity,
  CalendarDays,
} from "lucide-react";
import CountUp from "@/app/deck/CountUp";

export default function VoiceCalculator() {
  // State
  const [provider, setProvider] = useState("vapi");
  const [concurrency, setConcurrency] = useState(10);
  const [duration, setDuration] = useState(1);
  const [accounts, setAccounts] = useState(1);
  const [accountsText, setAccountsText] = useState(String(accounts));
  const [cronInterval, setCronInterval] = useState(3); // Minutes

  // Stats count up once on first view, then render instantly — numbers the
  // user is reading on every slider move must not re-animate. The window
  // outlives CountUp's default 1200ms duration so a count never restarts.
  const [revealing, setRevealing] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setRevealing(false), 1400);
    return () => clearTimeout(t);
  }, []);

  // Same formatting CountUp uses, so values render identically before and
  // after the reveal instead of flipping between toFixed and toLocaleString.
  const fmt = (n: number, decimals: number) =>
    n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  // Sync concurrency when provider changes
  const handleProviderChange = (p: string) => {
    setProvider(p);
    setConcurrency(p === "vapi" ? 10 : 20);
  };

  const accountsValid = /^\d+$/.test(accountsText.trim());

  // Calculations
  const calculations = useMemo(() => {
    // 1. THEORETICAL Max (Mathematical steady-state)
    const theoreticalMin = (concurrency / duration) * accounts;

    // 2. CRON-RESTRICTED Max (The "Wake up" limit)
    // Every cron interval, we can trigger at most (Concurrency * Accounts)
    const cronMaxPerInterval = concurrency * accounts;
    const cronRestrictedMin = cronMaxPerInterval / cronInterval;

    // 3. ACTUAL Steady State (The lower of the two)
    // If calls are short (1m) but cron is slow (3m), the Cron is the bottleneck.
    // If calls are long (10m) but cron is fast (3m), the Concurrency Slots are the bottleneck.
    const actualMin = Math.min(theoreticalMin, cronRestrictedMin);

    // Infrastructure Stats
    const dbOpsPerAccount = 8;
    const totalDbOpsPerCron = dbOpsPerAccount * accounts;
    const estimatedRuntimeSeconds = accounts * 8;

    return {
      min: actualMin,
      threeMin: actualMin * 3,
      tenMin: actualMin * 10,
      hour: actualMin * 60,
      eightHours: actualMin * 60 * 8,
      day: actualMin * 60 * 24,
      dbOps: totalDbOpsPerCron,
      runtime: estimatedRuntimeSeconds,
      qps: totalDbOpsPerCron / (cronInterval * 60),
      isCronBottleneck: cronRestrictedMin < theoreticalMin,
    };
  }, [concurrency, duration, accounts, cronInterval]);

  const stats = [
    {
      label: "Every Minute (Avg)",
      value: fmt(calculations.min, 1),
      num: calculations.min,
      decimals: 1,
      color: "text-brand",
      bg: "bg-brand/10",
      border: "border-brand/20",
    },
    {
      label: "Per Cron Run (3m)",
      value: fmt(calculations.threeMin, 0),
      num: calculations.threeMin,
      decimals: 0,
      color: "text-brand-light",
      bg: "bg-brand-light/10",
      border: "border-brand-light/20",
    },
    {
      label: "Every 10 Minutes",
      value: fmt(calculations.tenMin, 0),
      num: calculations.tenMin,
      decimals: 0,
      color: "text-brand-strong",
      bg: "bg-brand-strong/10",
      border: "border-brand-strong/20",
    },
    {
      label: "Every Hour",
      value: fmt(calculations.hour, 0),
      num: calculations.hour,
      decimals: 0,
      color: "text-brand",
      bg: "bg-brand/10",
      border: "border-brand/20",
    },
    {
      label: "Per 8-Hour Shift",
      value: fmt(calculations.eightHours, 0),
      num: calculations.eightHours,
      decimals: 0,
      color: "text-brand-light",
      bg: "bg-brand-light/10",
      border: "border-brand-light/20",
    },
    {
      label: "Per 24 Hours",
      value: fmt(calculations.day, 0),
      num: calculations.day,
      decimals: 0,
      color: "text-brand-strong",
      bg: "bg-brand-strong/10",
      border: "border-brand-strong/20",
    },
  ];

  return (
    <div className="min-h-screen bg-black p-4 md:p-8 font-sans text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-gradient-to-br from-brand to-brand-strong rounded-xl text-white shadow-premium">
                <BarChart3 size={28} />
              </span>
              <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong bg-clip-text text-transparent">
                Voice Throughput Calculator
              </span>
            </h1>
            <p className="text-gray-400 mt-2">
              Accurate lead processing forecasts accounting for Batch Frequency.
            </p>
          </div>
          {/* Provider toggle — sliding pill (same pattern as billing-toggle)
              instead of the gradient jumping between buttons. Clicking it also
              ends the stat reveal (it sits outside the controls panel below). */}
          <div
            className="relative flex gap-0 bg-zinc-900 p-1.5 rounded-xl border border-brand/20"
            onClickCapture={() => setRevealing(false)}
          >
            <div
              aria-hidden="true"
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-lg bg-gradient-to-r from-brand to-brand-strong shadow-premium transition-transform duration-200 ease-[var(--ease-out)]"
              style={{
                width: "calc(50% - 0.375rem)",
                transform:
                  provider === "vapi" ? "translateX(0)" : "translateX(100%)",
              }}
            />
            <button
              onClick={() => handleProviderChange("vapi")}
              className={`relative z-10 flex-1 px-6 py-2 rounded-lg font-bold transition-colors duration-200 ${
                provider === "vapi" ? "text-white" : "text-gray-400 hover:bg-zinc-800"
              }`}
            >
              Vapi
            </button>
            <button
              onClick={() => handleProviderChange("retail")}
              className={`relative z-10 flex-1 px-6 py-2 rounded-lg font-bold transition-colors duration-200 ${
                provider === "retail" ? "text-white" : "text-gray-400 hover:bg-zinc-800"
              }`}
            >
              Retell
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Panel */}
          <div
            className="lg:col-span-4 space-y-6"
            onChangeCapture={() => setRevealing(false)}
            onClickCapture={() => setRevealing(false)}
          >
            <div className="bg-zinc-900 rounded-2xl border border-brand/20 p-6">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b border-brand/20 pb-4">
                <Zap size={18} className="text-brand" />
                System Constraints
              </h2>

              <div className="space-y-8">
                {/* Max Concurrency */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-gray-300">
                      Concurrency per Account
                    </label>
                    <span className="text-xs font-black px-2 py-0.5 bg-brand/20 rounded text-brand-light">
                      {concurrency}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    value={concurrency}
                    onChange={(e) => setConcurrency(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand"
                  />
                </div>

                {/* Avg Call Duration */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-gray-300">
                      Avg. Call Duration
                    </label>
                    <span className="text-xs font-black px-2 py-0.5 bg-brand/20 rounded text-brand-light">
                      {duration} min
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {[1, 3, 5, 7].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`py-2 text-xs font-bold rounded-lg border-2 transition ${duration === d ? "bg-gradient-to-r from-brand to-brand-strong border-brand text-white shadow-premium" : "bg-zinc-800 border-zinc-700 text-gray-400 hover:border-brand/50"}`}
                      >
                        {d}m
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand"
                  />
                </div>

                {/* Number of Accounts */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-gray-300">
                      Total Accounts
                    </label>
                    <span className="text-xs font-black px-2 py-0.5 bg-brand/20 rounded text-brand-light">
                      {accountsValid ? accounts : "—"}
                    </span>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={accountsText}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setAccountsText(raw);
                      const n = parseInt(raw, 10);
                      if (/^\d+$/.test(raw.trim()) && !Number.isNaN(n)) {
                        setAccounts(n);
                      }
                    }}
                    onBlur={() => {
                      if (!accountsValid) setAccountsText(String(accounts));
                    }}
                    className="w-full px-4 py-3 bg-zinc-800 border-2 border-zinc-700 rounded-xl font-bold text-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none text-white"
                  />
                </div>

                {/* Cron Interval */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-gray-300 flex items-center gap-1.5">
                      <CalendarDays size={14} className="text-brand" />
                      Cron Batch Frequency
                    </label>
                    <span className="text-xs font-black px-2 py-0.5 bg-brand/20 rounded text-brand-light">
                      {cronInterval} min
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    value={cronInterval}
                    onChange={(e) => setCronInterval(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand"
                  />
                  <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
                    How often your Vercel function wakes up to trigger the next
                    batch of calls.
                  </p>
                </div>
              </div>
            </div>

            {/* Platform Load Insights */}
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 text-white rounded-2xl p-6 shadow-premium border border-brand/10 space-y-4">
              <h3 className="font-bold text-brand-light flex items-center gap-2 text-sm uppercase tracking-widest">
                <Activity size={16} /> Infrastructure Health
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-brand/20">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Database size={14} className="text-brand" /> Supabase
                    QPS
                  </div>
                  <span className="text-xs font-bold text-gray-400">
                    {calculations.qps.toFixed(2)} ops/s
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-brand/20">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Server size={14} className="text-brand-strong" /> Vercel
                    Duration
                  </div>
                  <span className="text-xs font-bold text-gray-400">
                    ~{calculations.runtime}s
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-zinc-900 rounded-2xl border border-brand/20 overflow-hidden">
              <div className="border-b border-brand/20 px-6 py-5 flex items-center justify-between bg-zinc-800/50">
                <h2 className="font-black text-white tracking-tight uppercase">
                  Actual Throughput
                </h2>
                {calculations.isCronBottleneck && (
                  <div className="flex items-center gap-2 text-[10px] font-black text-brand-light bg-brand/20 px-3 py-1.5 rounded-full uppercase border border-brand/40 animate-fade-in [animation-duration:200ms]">
                    <AlertCircle size={12} className="text-brand" /> Cron Bottlenecked
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stats.map((stat, i) => (
                    <div
                      key={i}
                      className={`${stat.bg} rounded-2xl p-6 border-2 ${stat.border} transition group relative hover:shadow-premium`}
                    >
                      <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-2">
                        {stat.label}
                      </p>
                      <div className="flex items-baseline gap-1 relative z-10">
                        <span className={`text-3xl font-black ${stat.color} tabular-nums`}>
                          {revealing ? (
                            <CountUp to={stat.num} decimals={stat.decimals} />
                          ) : (
                            stat.value
                          )}
                        </span>
                        <span className="text-sm font-bold text-gray-500 uppercase">
                          leads
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Analysis Breakdown */}
                <div className="mt-10 p-6 bg-zinc-800 rounded-2xl text-gray-300 border border-brand/10">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Info size={18} className="text-brand" />
                    Why are these numbers showing like this?
                  </h3>

                  <div className="space-y-4 text-sm leading-relaxed">
                    <div
                      className={`p-4 rounded-xl border-l-4 ${calculations.isCronBottleneck ? "bg-brand/10 border-brand" : "bg-brand-strong/10 border-brand-strong"}`}
                    >
                      <p className="font-bold text-white mb-1">
                        Current Bottleneck:{" "}
                        {calculations.isCronBottleneck
                          ? "Cron Frequency"
                          : "Concurrency Slots"}
                      </p>
                      {calculations.isCronBottleneck ? (
                        <p className="text-gray-300">
                          Your calls are finishing in {duration}m, but your cron
                          only triggers every {cronInterval}m. You have{" "}
                          {(cronInterval - duration).toFixed(1)} minutes of idle
                          time where slots are empty. Your maximum throughput is
                          limited to{" "}
                          <b className="text-brand">
                            {concurrency * accounts} leads every {cronInterval}{" "}
                            mins.
                          </b>
                        </p>
                      ) : (
                        <p className="text-gray-300">
                          Your calls are long ({duration}m) and your cron
                          triggers frequently ({cronInterval}m). Your bottleneck
                          is simply the number of concurrent slots available (
                          {concurrency * accounts}).
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-700">
                        <span className="block text-[10px] uppercase font-black text-gray-500 mb-1">
                          Theoretical Limit
                        </span>
                        <span className="text-xl font-bold text-white">
                          {((concurrency / duration) * accounts * 60).toFixed(
                            0,
                          )}{" "}
                          <span className="text-xs text-gray-500">
                            leads/hr
                          </span>
                        </span>
                        <p className="text-[11px] mt-2 italic text-gray-400">
                          If calls started immediately as slots opened.
                        </p>
                      </div>
                      <div className="bg-zinc-900 p-4 rounded-xl border border-brand/30">
                        <span className="block text-[10px] uppercase font-black text-brand mb-1">
                          Actual Limit (Cron-Aware)
                        </span>
                        <span className="text-xl font-bold text-white">
                          {calculations.hour.toFixed(0)}{" "}
                          <span className="text-xs text-gray-500">
                            leads/hr
                          </span>
                        </span>
                        <p className="text-[11px] mt-2 italic text-gray-400">
                          Realistic output based on {cronInterval}m batching.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-start gap-4 p-4 bg-brand/10 rounded-xl border border-brand/20">
                  <ShieldCheck className="text-brand shrink-0" size={24} />
                  <div className="text-xs text-gray-300 leading-relaxed">
                    <strong className="text-brand">Optimization Advice:</strong> If you want to process
                    leads faster with 1-minute calls, you MUST reduce the Cron
                    Interval or move to a &quot;Queue&quot; system. Currently,
                    your system &quot;rests&quot; for 2 minutes after the calls
                    finish before the next batch starts.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
