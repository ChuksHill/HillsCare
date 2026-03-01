"use client";
import React from 'react';

export default function SaaSOverview() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl md:text-6xl tracking-tight">
            SaaS <span className="text-primary italic">Intelligence</span> Center
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-muted-foreground sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            A comprehensive overview of your hospital network's operational and financial health.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a href="/saas/analytics" className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
              Go to Analytics
            </a>
            <a href="/saas/hospital" className="px-8 py-3 bg-muted text-foreground border border-border rounded-xl font-bold hover:bg-muted/80 transition-all">
              Manage Hospitals
            </a>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-background border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center text-2xl mb-6">
              📊
            </div>
            <h3 className="text-xl font-bold mb-2">Real-time Data</h3>
            <p className="text-muted-foreground">Monitor patient flow, bed availability, and medical staff status in real-time across all regions.</p>
          </div>
          <div className="bg-background border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center text-2xl mb-6">
              💰
            </div>
            <h3 className="text-xl font-bold mb-2">Financial Insights</h3>
            <p className="text-muted-foreground">Track revenue trends, billing status, and financial performance for individual hospitals and the entire network.</p>
          </div>
          <div className="bg-background border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center text-2xl mb-6">
              🤖
            </div>
            <h3 className="text-xl font-bold mb-2">AI Optimization</h3>
            <p className="text-muted-foreground">Leverage our proprietary AI models to predict patient surges and optimize staff allocation effectively.</p>
          </div>
        </div>
      </main>
    </div>
  );
}



