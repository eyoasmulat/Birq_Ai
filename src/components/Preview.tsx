import { Sparkles, LayoutDashboard, Users, BriefcaseBusiness, Boxes, Wallet, CalendarDays, Bell, ChevronRight } from 'lucide-react'
export function Preview() {
  const screenshotUrl = import.meta.env.VITE_ERP_SCREENSHOT_URL
  if (screenshotUrl) return <div className="workspace-preview"><img src={screenshotUrl} alt="AIT Operation ERP dashboard screenshot" className="w-full rounded-2xl border border-[#d5c9df] shadow-xl"/></div>
  return <div className="workspace-preview" role="img" aria-label="Illustrative preview of the AIT ERP dashboard with project, stock and activity summaries">
    <div className="art-orbit"/>
    <div className="preview-window">
      <div className="flex items-center gap-1.5 h-9 px-3 border-b border-[#ded5e5] bg-white">
        <span className="w-2 h-2 rounded-full bg-[#dfa5c0]"/><span className="w-2 h-2 rounded-full bg-rose"/><span className="w-2 h-2 rounded-full bg-[#7ac9a5]"/>
        <span className="mx-auto text-[9px] font-semibold text-slate-500 tracking-wide">AIT Operation ERP</span>
      </div>
      <div className="preview-body">
        <div className="preview-side">
          <div className="font-heading font-bold text-[14px] text-white mb-4 px-1">AIT ERP</div>
          {([[LayoutDashboard,'Overview'],[Users,'People'],[BriefcaseBusiness,'Projects'],[Boxes,'Inventory'],[Wallet,'Finance']] as const).map(([Icon,label],i) =>
            <div className={'preview-menu '+(i===0?'bg-brand text-white':'')} key={label}><Icon size={13}/>{label}</div>)}
        </div>
        <div className="preview-main">
          <div className="flex justify-between items-center mb-3"><div><div className="text-[9px] text-slate-500">Workspace / Overview</div><div className="font-heading font-bold text-[17px] mt-1">Business overview</div></div><Bell size={15} className="text-brand"/></div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
            {([[Users,'Employees','248'],[BriefcaseBusiness,'Projects','36'],[Boxes,'Stock items','1,284']] as const).map(([Icon,label,value]) => <div className="preview-box p-2 sm:p-3" key={label}>
              <Icon size={16} className="text-brand mb-1.5"/><div className="preview-label text-slate-500">{label}</div><div className="font-heading font-bold text-[16px] sm:text-[20px]">{value}</div>
            </div>)}
          </div>
          <div className="preview-box mt-2.5 p-2 sm:p-3">
            <div className="flex justify-between items-center"><span className="text-[11px] font-bold">Project activity</span><span className="text-[9px] text-slate-500">This month</span></div>
            <svg viewBox="0 0 300 85" className="w-full mt-2" aria-hidden="true">
              {[15,38,61,80].map(y => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e3dce9" strokeDasharray="3 3"/>)}
              {[28,42,35,49,41,57,50,63,54,70,65,78].map((v,i) => <rect key={i} x={i*25+3} y={80-v} width="14" height={v} rx="3" fill={i===11?'#d5a0c3':i%2?'#304b80':'#a8a8d0'}/>)}
            </svg>
          </div>
          <div className="preview-box mt-2.5 flex items-center gap-2 p-2 sm:p-3"><CalendarDays size={16} className="text-brand"/><div><div className="text-[10px] font-bold">Upcoming approvals</div><div className="text-[9px] text-slate-500">Review pending requests</div></div><ChevronRight size={13} className="ml-auto text-slate-400"/></div>
        </div>
      </div>
    </div>
    <div className="relative -mt-2 ml-auto mr-2 w-fit flex items-center gap-3 rounded-xl bg-white border border-[#d9c8dd] px-4 py-3 shadow-lg">
      <span className="grid place-items-center bg-[#f4dce9] text-[#633857] w-9 h-9 rounded-lg"><Sparkles size={19}/></span>
      <span><span className="block font-bold text-sm">AI notifications</span><span className="block text-xs text-slate-500">Updates across your workspace</span></span>
    </div>
  </div>
}

