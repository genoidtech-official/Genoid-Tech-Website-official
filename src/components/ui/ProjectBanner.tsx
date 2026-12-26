import React from 'react'
import { 
  Mic, 
  Headphones, 
  ShoppingBag, 
  Cpu, 
  BarChart3, 
  PieChart, 
  Activity, 
  ArrowRight, 
  Sparkles, 
  Layers,
  Laptop
} from 'lucide-react'

interface ProjectBannerProps {
  bannerType?: string
  title: string
  imageUrl?: string
}

export const ProjectBanner: React.FC<ProjectBannerProps> = ({ bannerType, title, imageUrl }) => {
  // If specific bannerType is provided, render the rich custom mockup matching the design image
  if (bannerType === 'speak-karo') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#0B1E3D] via-[#08132B] to-[#040817] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-blue-900/40">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />
        
        {/* Left Branding */}
        <div className="relative z-10 space-y-1.5 max-w-[48%]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/30">
              <Mic className="w-4 h-4" />
            </div>
            <span className="font-bold text-white text-sm sm:text-base tracking-tight">Speak Karo</span>
          </div>
          <div className="pt-1">
            <div className="text-[11px] sm:text-xs font-semibold text-sky-200">Speak Today</div>
            <div className="text-[11px] sm:text-xs font-semibold text-cyan-400">Lead Tomorrow</div>
          </div>
        </div>

        {/* Right Devices Mockup Graphic */}
        <div className="relative z-10 flex items-center gap-2 justify-end w-[52%]">
          {/* Laptop mockup */}
          <div className="w-32 sm:w-40 rounded-lg bg-[#060D1E] border border-cyan-500/30 shadow-2xl p-1.5 space-y-1 transform -rotate-1">
            <div className="flex items-center gap-1 pb-1 border-b border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span className="text-[8px] font-mono text-cyan-300/80 ml-1">AI Evaluator</span>
            </div>
            <div className="flex items-center gap-1.5 bg-cyan-950/40 rounded p-1">
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white text-[9px] font-bold">
                HR
              </div>
              <div className="space-y-0.5 flex-1">
                <div className="h-1 bg-cyan-400/60 rounded w-full" />
                <div className="h-1 bg-cyan-400/30 rounded w-2/3" />
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="w-14 sm:w-16 rounded-xl bg-[#040914] border border-cyan-400/40 shadow-xl p-1 space-y-1 flex flex-col items-center">
            <div className="w-3 h-0.5 bg-cyan-500/40 rounded-full mt-0.5" />
            <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 my-1">
              <Mic className="w-3 h-3" />
            </div>
            <div className="flex items-center justify-center gap-0.5 w-full">
              <span className="w-0.5 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="w-0.5 h-3.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="w-0.5 h-2 bg-cyan-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (bannerType === 'voxcart') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#091C4A] via-[#081335] to-[#04081A] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-blue-900/30">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Left Branding */}
        <div className="relative z-10 space-y-1.5 max-w-[48%]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300 shadow-lg shadow-blue-500/30">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <span className="font-bold text-white text-sm sm:text-base tracking-tight">VoxCart</span>
          </div>
          <div className="pt-1">
            <div className="text-[11px] sm:text-xs font-semibold text-blue-200">Shop by Voice</div>
            <div className="text-[11px] sm:text-xs font-semibold text-blue-300">Live Without Limits</div>
          </div>
        </div>

        {/* Right Phone Mockup with Voice Wave */}
        <div className="relative z-10 flex items-center gap-2 justify-end w-[52%]">
          <div className="w-20 sm:w-24 rounded-2xl bg-[#060D24] border border-blue-400/40 shadow-2xl p-2 space-y-2 flex flex-col items-center">
            <div className="w-5 h-1 bg-blue-500/40 rounded-full" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/40">
              <Mic className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-center gap-0.5 w-full py-1">
              <span className="w-0.5 h-2 bg-blue-400 rounded-full" />
              <span className="w-0.5 h-4 bg-cyan-400 rounded-full animate-pulse" />
              <span className="w-0.5 h-3 bg-blue-400 rounded-full" />
              <span className="w-0.5 h-5 bg-cyan-300 rounded-full animate-pulse" />
              <span className="w-0.5 h-2 bg-blue-400 rounded-full" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-blue-950/70 border border-blue-500/30 flex items-center justify-center text-blue-300 shadow-lg">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-950/70 border border-blue-500/30 flex items-center justify-center text-cyan-300 shadow-lg">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (bannerType === 'semiconductor') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#0B1528] via-[#070D1B] to-[#03060E] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-indigo-900/30">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        
        {/* Left Telemetry Box with PASS / FAIL */}
        <div className="relative z-10 w-[50%] space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono font-bold flex items-center gap-1 shadow-sm shadow-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              PASS
            </span>
            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-mono font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              FAIL
            </span>
          </div>

          {/* Mini telemetry sparkline & metrics */}
          <div className="p-2 rounded-lg bg-navy-950/80 border border-slate-700/60 space-y-1.5">
            <div className="flex justify-between items-center text-[9px] font-mono text-slate-300">
              <span>Yield Sensor</span>
              <span className="text-emerald-400 font-bold">98.4%</span>
            </div>
            <div className="h-6 flex items-end gap-1 pt-1">
              <span className="w-1.5 h-2 bg-blue-500/60 rounded-t" />
              <span className="w-1.5 h-3.5 bg-blue-500/70 rounded-t" />
              <span className="w-1.5 h-5 bg-cyan-400 rounded-t" />
              <span className="w-1.5 h-4 bg-blue-500/70 rounded-t" />
              <span className="w-1.5 h-5.5 bg-emerald-400 rounded-t" />
              <span className="w-1.5 h-4.5 bg-cyan-400 rounded-t" />
            </div>
          </div>
        </div>

        {/* Right Silicon Wafer Disc Graphic */}
        <div className="relative z-10 flex justify-end w-[48%]">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-blue-600/40 via-cyan-500/50 to-emerald-400/50 p-[2px] shadow-2xl shadow-cyan-500/20 flex items-center justify-center transform rotate-12">
            <div className="w-full h-full rounded-full bg-[#080E1C] overflow-hidden relative flex items-center justify-center">
              {/* Wafer grid pattern */}
              <div 
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px), linear-gradient(to right, #0066FF 1px, transparent 1px), linear-gradient(to bottom, #0066FF 1px, transparent 1px)',
                  backgroundSize: '12px 12px'
                }}
              />
              <div className="relative z-10 w-10 h-10 rounded bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-inner">
                <Cpu className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (bannerType === 'sales-analytics') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#061833] via-[#051125] to-[#020712] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-cyan-900/30">
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Dashboard Visualization Mockup */}
        <div className="relative z-10 w-full grid grid-cols-2 gap-3 items-center">
          {/* Bar Charts Box */}
          <div className="p-2.5 rounded-xl bg-navy-950/90 border border-cyan-500/30 space-y-2 shadow-xl">
            <div className="flex justify-between items-center text-[10px] font-mono text-cyan-300">
              <span className="font-semibold">Revenue Trends</span>
              <span className="text-emerald-400 font-bold">+28%</span>
            </div>
            <div className="h-10 flex items-end justify-between gap-1 pt-1">
              <span className="w-2.5 h-4 bg-cyan-600/50 rounded-t" />
              <span className="w-2.5 h-6 bg-cyan-500/70 rounded-t" />
              <span className="w-2.5 h-8 bg-sky-400 rounded-t" />
              <span className="w-2.5 h-5 bg-cyan-500/70 rounded-t" />
              <span className="w-2.5 h-10 bg-gradient-to-t from-blue-600 to-cyan-300 rounded-t shadow-sm shadow-cyan-400/40" />
            </div>
          </div>

          {/* Pie Chart & KPI Box */}
          <div className="p-2.5 rounded-xl bg-navy-950/90 border border-blue-500/30 space-y-2 shadow-xl">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
              <span>Category Share</span>
              <PieChart className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <div className="w-9 h-9 rounded-full border-4 border-cyan-400 border-r-emerald-500 border-b-blue-500 flex items-center justify-center">
                <span className="text-[8px] font-mono font-bold text-white">BI</span>
              </div>
              <div className="space-y-0.5 text-[9px] font-mono text-slate-400">
                <div className="text-white font-semibold">$240K Sales</div>
                <div className="text-cyan-400 font-medium">94.2% Insight</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (bannerType === 'handwritten-recognition') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#08152B] via-[#050E1F] to-[#02060F] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-emerald-900/30">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Step 1: Handwritten Word "hello" */}
        <div className="relative z-10 w-[30%] p-2.5 rounded-xl bg-white/95 border border-slate-300 shadow-xl flex items-center justify-center">
          <span className="font-serif italic text-slate-900 text-lg sm:text-xl font-bold tracking-wider">
            hello
          </span>
        </div>

        {/* Step 2: Animated Arrow */}
        <div className="relative z-10 flex flex-col items-center justify-center text-cyan-400">
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
          <span className="text-[8px] font-mono text-cyan-300/80 mt-0.5">CRNN</span>
        </div>

        {/* Step 3: Neural Network & Predicted Tokens */}
        <div className="relative z-10 w-[50%] flex items-center gap-2 justify-end">
          {/* Neural Network Nodes */}
          <div className="flex items-center gap-1.5 py-1">
            <div className="space-y-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-400 shadow-sm shadow-blue-400" />
              <div className="w-2 h-2 rounded-full bg-blue-400 shadow-sm shadow-blue-400" />
              <div className="w-2 h-2 rounded-full bg-blue-400 shadow-sm shadow-blue-400" />
            </div>
            <div className="space-y-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
            </div>
          </div>

          {/* Predicted Text List */}
          <div className="p-2 rounded-xl bg-navy-950/90 border border-emerald-500/30 font-mono text-[9px] sm:text-[10px] space-y-0.5 text-slate-300 shadow-xl">
            <div className="text-emerald-400 font-bold">• hello</div>
            <div>• world</div>
            <div>• image</div>
            <div>• text</div>
          </div>
        </div>
      </div>
    )
  }

  if (bannerType === 'genoid-platform') {
    return (
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#091838] via-[#061025] to-[#030814] overflow-hidden flex items-center justify-between p-4 sm:p-5 border-b border-blue-900/30">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Left Branding */}
        <div className="relative z-10 space-y-1.5 max-w-[48%]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white text-xs font-bold font-mono shadow-md shadow-blue-500/30">
              GT
            </div>
            <span className="font-bold text-white text-sm sm:text-base tracking-tight">Genoid Tech</span>
          </div>
          <div className="pt-1">
            <div className="text-[11px] sm:text-xs font-semibold text-white">Innovative Solutions</div>
            <div className="text-[10px] sm:text-[11px] text-slate-300">for a Smarter Tomorrow</div>
          </div>
          <div className="text-[8px] font-mono text-cyan-300/80 pt-0.5">
            AI Solutions | Software | EdTech
          </div>
        </div>

        {/* Right Laptop Displaying Web App */}
        <div className="relative z-10 flex justify-end w-[50%]">
          <div className="w-36 sm:w-44 rounded-lg bg-[#080D21] border border-blue-400/40 shadow-2xl p-1.5 space-y-1 transform rotate-1">
            <div className="flex items-center gap-1 pb-1 border-b border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/80" />
              <span className="text-[7px] font-mono text-blue-300 ml-1">genoidtech.com</span>
            </div>
            <div className="h-14 rounded bg-gradient-to-tr from-navy-950 via-blue-950 to-indigo-950 p-1.5 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="h-1.5 w-16 bg-blue-400/70 rounded" />
                <div className="h-1 w-10 bg-slate-400/50 rounded" />
              </div>
              <div className="flex gap-1">
                <span className="h-3 w-8 bg-blue-600/60 rounded" />
                <span className="h-3 w-8 bg-emerald-600/60 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Fallback to standard Image URL
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-navy-950">
      <img
        src={imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
    </div>
  )
}
