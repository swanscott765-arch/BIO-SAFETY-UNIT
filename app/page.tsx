'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ShieldAlert, Droplets, UserX, XOctagon, CheckCircle } from 'lucide-react';

export default function PEBFOCampaign() {
  const [reportStatus, setReportStatus] = useState<string | null>(null);

  const handleReport = () => {
    setReportStatus('transmitting');
    setTimeout(() => {
      setReportStatus('success');
      setTimeout(() => setReportStatus(null), 5000);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] overflow-x-hidden flex flex-col" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      
      {/* Top Header - Mimicking the theme header using Marquee */}
      <header className="bg-[#001f3f] text-white px-[40px] py-[20px] flex flex-col md:flex-row justify-between items-center border-b-[4px] border-[#ff4136]">
         <div className="text-[24px] font-[800] tracking-[2px] uppercase mb-4 md:mb-0">
           BIO-SAFETY UNIT
         </div>
         <nav className="flex gap-[30px] text-[13px] font-[600] uppercase tracking-[1px]">
           <span className="opacity-100 border-b-[2px] border-white pb-[4px]">Directives</span>
           <span className="opacity-80">Reporting</span>
           <span className="opacity-80">Compliance</span>
           <span className="opacity-80">Resources</span>
         </nav>
      </header>

      <div className="flex-1 w-full max-w-[1200px] mx-auto p-[40px] flex flex-col gap-[30px]">
        
        {/* Main Grid: 2fr for Hero + Details, 1fr for Status */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[30px]">
          
          {/* Left Column: Hero & Danger Section */}
          <div className="flex flex-col gap-[40px]">
            {/* Header section (Hero) */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-center"
            >
              <div className="text-[11px] uppercase text-[#888] tracking-[2px] mb-[20px] border-b border-[#eee] pb-[10px] inline-block w-max">
                [ Public Health Directive 409-B ]
              </div>
              <h1 className="text-[48px] md:text-[64px] leading-[1] font-[900] uppercase text-[#001f3f] mb-[20px]">
                No Fluids.<br/>
                No Future.
              </h1>
              <p className="text-[18px] leading-[1.6] text-[#4a4a4a] max-w-[500px]">
                PROHIBIT THE EXCHANGE OF BODILY FLUIDS BETWEEN ORGANISMS. MAINTAIN PURE ISOLATION. PRESERVE STRUCTURAL INTEGRITY.
              </p>
            </motion.section>

            {/* The Danger Section */}
            <motion.section 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-[#001f3f] text-[32px] uppercase font-[900] tracking-tight mb-[20px] leading-[1.1]">
                Biological Compromise is Imminent
              </h2>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6] max-w-[500px] mb-6">
                Every interaction is a vector. Every exhalation is a threat. The human organism is fundamentally porous, leaking contaminants into the shared atmospheric commons at a rate of 1.2 liters of molecular discard daily.
              </p>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6] max-w-[500px]">
                By eliminating fluid exchange protocols (FEPs), we guarantee a 99.9% reduction in cross-contamination and emotional pathogen transfer.
              </p>
            </motion.section>
          </div>

          {/* Right Column: Status Panel (Replacing the old "Danger Box" with new stylings) */}
          <aside>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white border border-[#dee2e6] p-[30px] flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.05)] sticky top-[40px]"
            >
              <div className="text-[11px] uppercase text-[#888] tracking-[2px] mb-[20px] border-b border-[#eee] pb-[10px]">
                Alert Status: Red
              </div>
              <div className="flex items-center gap-[15px] mb-[5px]">
                <ShieldAlert className="w-12 h-12 text-[#ff4136]" />
                <div className="text-[48px] font-[800] text-[#ff4136] leading-none">
                  100%
                </div>
              </div>
              <div className="text-[14px] font-[600] text-[#1a1a1a] mb-[25px]">
                RISK OF CONTAMINATION WITHOUT ISOLATION
              </div>
              
              <div className="h-2 w-full bg-[#eee] mb-[20px]">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1.5, delay: 0.2 }}
                  className="h-full bg-[#ff4136]"
                />
              </div>

              <div className="mt-[auto] pt-[15px] p-[15px] bg-[#fff5f5] border border-dashed border-[#ff4136] text-[11px]">
                <strong>WARNING:</strong> Unauthorized proximity under 2.0m is strictly prohibited by Directive 804-C.
              </div>
            </motion.div>
          </aside>

        </div>

        {/* Prohibited Activities */}
        <section className="col-span-1 lg:col-span-2 lg:grid-column-span-2 mt-[20px]">
          <div className="text-[11px] uppercase text-[#888] tracking-[2px] mb-[20px] border-b border-[#eee] pb-[10px] flex items-center gap-2">
            <XOctagon className="w-4 h-4 text-[#ff4136]" /> Class 1 Violations
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
            {[
              {
                title: "Mucosal Contact",
                desc: "(Colloquially 'Kissing'). Extremely hazardous. Direct transfer of up to 80 million bacteria per 10-second encounter. Penalty: Immediate scrubdown.",
                icon: <Droplets className="w-6 h-6" />
              },
              {
                title: "Tactile Greetings",
                desc: "(Handshakes, hugs). Unsanctioned friction causes microscopic epidermal shedding and sebum transfer. Maintain 2-meter void distance.",
                icon: <UserX className="w-6 h-6" />
              },
              {
                title: "Shared Nutrition",
                desc: "Consumption of nutritional supplements from the same receptacle entirely negates sterile field protocols. Zero tolerance.",
                icon: <AlertCircle className="w-6 h-6" />
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -2 }}
                className="bg-[#eef2f7] p-[20px] border-l-[5px] border-[#001f3f]"
              >
                <div className="text-[#001f3f] mb-[15px]">{item.icon}</div>
                <h3 className="text-[14px] mb-[10px] uppercase text-[#001f3f] font-[700]">{item.title}</h3>
                <p className="text-[12px] leading-[1.4] text-[#555]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="col-span-1 lg:col-span-2 bg-white border border-[#dee2e6] shadow-[0_10px_30px_rgba(0,0,0,0.05)] p-[40px] md:p-[60px] text-center my-[20px]">
          <h2 className="text-[32px] md:text-[40px] text-[#001f3f] font-[900] uppercase mb-[20px] leading-[1.1]">
            Report a Violation
          </h2>
          <p className="text-[18px] leading-[1.6] text-[#4a4a4a] mb-[30px] max-w-[500px] mx-auto">
            Witnessed a fluid exchange? Complete form 8B immediately. Anonymous, secure, and essential for our collective purity.
          </p>
          <div className="flex flex-col items-center justify-center min-h-[60px]">
            <AnimatePresence mode="wait">
              {!reportStatus && (
                <motion.button 
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#ff4136] text-white px-[36px] py-[18px] font-[700] uppercase border-none hover:bg-[#e03a30] transition-colors cursor-pointer inline-block w-max"
                  onClick={handleReport}
                >
                  Initiate Report Sequence
                </motion.button>
              )}
              {reportStatus === 'transmitting' && (
                <motion.div
                  key="transmitting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-[#001f3f] text-[14px] font-[700] flex items-center justify-center gap-3 uppercase"
                >
                  <AlertCircle className="w-5 h-5 animate-pulse text-[#ff4136]" />
                  Transmitting Encrypted Telemetry...
                </motion.div>
              )}
              {reportStatus === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[#001f3f] text-[14px] font-[700] flex flex-col items-center gap-2 uppercase"
                >
                  <CheckCircle className="w-8 h-8 text-[#00ff00]" />
                  <span className="tracking-wider">Transmission Secured</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>

      <footer className="mt-auto border-t border-[#dee2e6] bg-white py-[20px] px-[40px]">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center text-[12px] text-[#555] uppercase tracking-[1px]">
          <div>
            © 2026 PEBFO Directive. All fluid rights revoked.
          </div>
          <div className="mt-[10px] md:mt-0 flex gap-[20px]">
            <span className="hover:text-[#001f3f] cursor-pointer">Sanitation Logs</span>
            <span className="hover:text-[#001f3f] cursor-pointer">Compliance</span>
            <span className="hover:text-[#001f3f] cursor-pointer">Purity Index</span>
          </div>
        </div>
      </footer>

      {/* Ticker from Top Warning Marquee */}
      <div className="bg-[#1a1a1a] text-[#00ff00] font-mono text-[12px] uppercase py-[10px] w-full border-t border-[#333]">
        <div className="marquee-container">
          <div className="marquee-content fast">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="mx-8 flex items-center pr-8 min-w-max">
                MANDATE 409-B IN EFFECT: REPORT ALL FLUID EXCHANGES IMMEDIATELY &nbsp; • &nbsp; SYSTEM STATUS: STABLE &nbsp; • &nbsp; SECTOR 7: CLEAN
              </span>
            ))}
          </div>
          <div className="marquee-content fast" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="mx-8 flex items-center pr-8 min-w-max">
                MANDATE 409-B IN EFFECT: REPORT ALL FLUID EXCHANGES IMMEDIATELY &nbsp; • &nbsp; SYSTEM STATUS: STABLE &nbsp; • &nbsp; SECTOR 7: CLEAN
              </span>
            ))}
          </div>
        </div>
      </div>

    </main>
  );
}
