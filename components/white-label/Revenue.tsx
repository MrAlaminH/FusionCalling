"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { TrendingUp, DollarSign, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Revenue() {
  const [clients, setClients] = useState(10);
  const [clientsText, setClientsText] = useState(String(clients));
  const [avgPrice, setAvgPrice] = useState(299);
  const [avgPriceText, setAvgPriceText] = useState(String(avgPrice));
  const clientsValid = /^\d+$/.test(clientsText.trim());
  const avgPriceValid = /^\d+$/.test(avgPriceText.trim());

  const calculateRevenue = () => {
    const monthlyRevenue = clients * avgPrice;
    const annualRevenue = monthlyRevenue * 12;

    return {
      monthlyRevenue,
      annualRevenue,
    };
  };

  const revenue = calculateRevenue();

  return (
    <section className="w-full bg-black py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <Reveal animation="animate-fade-in-up" className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
            Calculate Your
            <span className="bg-gradient-to-r from-brand-light via-brand to-brand-strong text-transparent bg-clip-text">
              {" "}
              Revenue Potential
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
            See how much you can earn by becoming a Fusion Calling partner.
            Adjust the inputs to see your potential revenue.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto">
          {/* Calculator Inputs */}
          <Reveal animation="animate-fade-in-left" delay={0.1}>
            <Card className="bg-black border-brand/20 h-full">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-brand/10 border border-brand/30 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-brand" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Revenue Calculator
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Adjust these numbers to see your potential
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Number of Clients */}
                  <div>
                    <label
                      htmlFor="clients"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Number of Clients
                    </label>
                    <Input
                      id="clients"
                      type="number"
                      min="1"
                      max="1000"
                      value={clientsText}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setClientsText(raw);
                        const n = parseInt(raw, 10);
                        if (/^\d+$/.test(raw.trim()) && !Number.isNaN(n)) {
                          setClients(n);
                        }
                      }}
                      onBlur={() => {
                        if (!clientsValid) setClientsText(String(clients));
                      }}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                    <input
                      type="range"
                      min="1"
                      max="1000"
                      value={clients}
                      onChange={(e) => {
                        const n = parseInt(e.target.value, 10);
                        setClients(n);
                        setClientsText(String(n));
                      }}
                      className="w-full mt-2 h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-brand"
                    />
                  </div>

                  {/* Average Price */}
                  <div>
                    <label
                      htmlFor="price"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Average Price per Client ($/month)
                    </label>
                    <Input
                      id="price"
                      type="number"
                      min="99"
                      max="10000"
                      step="10"
                      value={avgPriceText}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setAvgPriceText(raw);
                        const n = parseInt(raw, 10);
                        if (/^\d+$/.test(raw.trim()) && !Number.isNaN(n)) {
                          setAvgPrice(n);
                        }
                      }}
                      onBlur={() => {
                        if (!avgPriceValid) setAvgPriceText(String(avgPrice));
                      }}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                    <input
                      type="range"
                      min="99"
                      max="10000"
                      step="10"
                      value={avgPrice}
                      onChange={(e) => {
                        const n = parseInt(e.target.value, 10);
                        setAvgPrice(n);
                        setAvgPriceText(String(n));
                      }}
                      className="w-full mt-2 h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-brand"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-brand/5 border border-brand/20">
                    <p className="text-sm text-gray-300 leading-relaxed">
                      <span className="font-semibold text-brand-light">
                        You keep 100%
                      </span>{" "}
                      of what you charge your clients. Your only cost is the flat
                      Fusion Calling subscription you choose.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Revenue Results */}
          <Reveal animation="animate-fade-in-right" delay={0.2}>
            <Card className="bg-black border-brand/30 h-full">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Your Earnings
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Based on your inputs above
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Monthly Revenue */}
                  <div className="p-4 sm:p-6 rounded-xl bg-black border border-zinc-800">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="w-5 h-5 text-brand" />
                      <span className="text-gray-400 text-sm">Monthly Revenue</span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-white">
                      ${revenue.monthlyRevenue.toLocaleString()}
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      {clientsValid && avgPriceValid ? (
                        `Total from ${clients} client${clients !== 1 ? "s" : ""}`
                      ) : (
                        "Enter clients and average price to estimate revenue."
                      )}
                    </p>
                  </div>

                  {/* Annual Revenue */}
                  <div className="p-4 sm:p-6 rounded-xl bg-black border-green-500/30">
                    <div className="flex items-center gap-3 mb-2">
                      <DollarSign className="w-5 h-5 text-green-500" />
                      <span className="text-gray-400 text-sm">Annual Revenue</span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-green-500">
                      ${revenue.annualRevenue.toLocaleString()}
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      You keep 100% of what you charge your clients
                    </p>
                  </div>

                  {/* Projected Annual */}
                  <div className="p-4 sm:p-6 rounded-xl bg-black border-brand/30">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="w-5 h-5 text-brand" />
                      <span className="text-gray-400 text-sm">Growth Potential</span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-brand">
                      {clients * 12}
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      Client-touches per year at {clients} clients
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Bottom Note */}
        <Reveal animation="animate-fade-in-up" delay={0.3} className="mt-8 sm:mt-12 text-center max-w-3xl mx-auto">
          <p className="text-gray-500 text-xs sm:text-sm">
            *This is a projection based on your inputs. Actual earnings may vary
            based on client retention, pricing strategy, and market conditions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
