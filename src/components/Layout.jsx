import { useState } from 'react'
import { FileText, List, BarChart3, Menu, X, PanelLeftClose, PanelLeftOpen } from 'lucide-react'

const tabs = [
  { id: 'form',      label: 'ใบส่งสินเชื่อ',    icon: FileText },
  { id: 'cases',     label: 'รายการเคส',         icon: List },
  { id: 'dashboard', label: 'Dashboard',          icon: BarChart3 },
]

const LS_KEY = 'iks_sidebar_collapsed'
const readCollapsed = () => { try { return localStorage.getItem(LS_KEY) === '1' } catch { return false } }
const saveCollapsed = v => { try { localStorage.setItem(LS_KEY, v ? '1' : '0') } catch { /* ignore */ } }

export default function Layout({ activeTab, onTabChange, children }) {
  const [collapsed, setCollapsed] = useState(readCollapsed)   // ย่อเมนู (เฉพาะจอใหญ่)
  const [mobileOpen, setMobileOpen] = useState(false)          // เมนูเลื่อนออกมา (มือถือ/แท็บเล็ต)

  const current = tabs.find(t => t.id === activeTab) || tabs[0]
  const CurrentIcon = current.icon

  const toggleCollapsed = () => setCollapsed(c => { saveCollapsed(!c); return !c })
  const go = id => { onTabChange(id); setMobileOpen(false) }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* พื้นหลังมืดตอนเปิดเมนูบนมือถือ */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex flex-col bg-gradient-to-b from-brand-800 to-brand-900 text-white shadow-xl
          transition-all duration-200 lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          ${collapsed ? 'lg:w-[76px]' : 'lg:w-64'}`}
      >
        {/* โลโก้ (พื้นขาวเพราะโลโก้เป็นพื้นขาว) */}
        <div className="px-3 pt-4 pb-3">
          <div className={`bg-white rounded-xl flex items-center justify-center h-[60px] ${collapsed ? 'lg:px-0' : 'px-3'}`}>
            <img src="/logo.png" alt="IKS อีซูซุกรุงเทพเซลส์" className={`h-10 w-auto ${collapsed ? 'lg:hidden' : ''}`} />
            <img src="/favicon.png" alt="IKS" className={`h-9 w-9 hidden ${collapsed ? 'lg:block' : ''}`} />
          </div>
          <div className={`mt-3 px-1 ${collapsed ? 'lg:hidden' : ''}`}>
            <h1 className="font-display font-bold text-lg leading-none">IKS Finance</h1>
            <p className="text-blue-200 text-xs mt-1">ระบบสินเชื่อรถยนต์อีซูซุ</p>
          </div>
        </div>

        <div className="mx-4 border-t border-white/10" />

        {/* เมนู */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {tabs.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                title={tab.label}
                aria-current={active ? 'page' : undefined}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${collapsed ? 'lg:justify-center' : ''}
                  ${active ? 'bg-white/15 text-white' : 'text-blue-100/80 hover:bg-white/10 hover:text-white'}`}
              >
                {active && <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-copper-500" />}
                <Icon size={18} className="shrink-0" />
                <span className={collapsed ? 'lg:hidden' : ''}>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        {/* ท้ายเมนู: ปุ่มย่อ/ขยาย (จอใหญ่) + ชื่อบริษัท */}
        <div className="px-3 pb-4">
          <button
            onClick={toggleCollapsed}
            title={collapsed ? 'ขยายเมนู' : 'ย่อเมนู'}
            className={`hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-lg text-xs text-blue-200 hover:bg-white/10 hover:text-white transition-colors ${collapsed ? 'justify-center' : ''}`}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            {!collapsed && <span>ย่อเมนู</span>}
          </button>
          <p className={`mt-2 px-3 text-[11px] text-blue-300/70 ${collapsed ? 'lg:hidden' : ''}`}>อีซูซุกรุงเทพเซลส์</p>
        </div>
      </aside>

      {/* พื้นที่เนื้อหา */}
      <div className={`transition-all duration-200 ${collapsed ? 'lg:pl-[76px]' : 'lg:pl-64'}`}>
        {/* แถบบน: ชื่อหน้า (+ ปุ่มเมนูบนมือถือ) */}
        <header className="sticky top-0 z-20 h-14 bg-white/95 backdrop-blur border-b-2 border-copper-500 shadow-sm flex items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-brand-700 hover:bg-brand-50"
            aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <CurrentIcon size={20} className="text-brand-600" />
          <h2 className="font-display font-semibold text-brand-700 text-base">{current.label}</h2>
        </header>

        <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6">
          {children}
        </main>
      </div>
    </div>
  )
}
