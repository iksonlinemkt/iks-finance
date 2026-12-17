import { FileText, List, BarChart3 } from 'lucide-react'

const tabs = [
  { id: 'form',      label: 'ใบส่งสินเชื่อ',    icon: FileText },
  { id: 'cases',     label: 'รายการเคส',         icon: List },
  { id: 'dashboard', label: 'Dashboard',          icon: BarChart3 },
]

export default function Layout({ activeTab, onTabChange, children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top navbar */}
      <header className="bg-white shadow-md border-b-[3px] border-copper-500">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[68px]">
            <div className="flex items-center gap-3 sm:gap-4">
              <img src="/logo.png" alt="IKS อีซูซุกรุงเทพเซลส์" className="h-11 w-auto" />
              <div className="hidden md:block border-l border-gray-200 pl-4">
                <h1 className="font-display font-bold text-brand-700 text-lg leading-none">IKS Finance</h1>
                <p className="text-gray-500 text-xs mt-1">ระบบสินเชื่อรถยนต์อีซูซุ</p>
              </div>
            </div>

            {/* Tab navigation */}
            <nav className="flex items-center bg-brand-50 rounded-xl p-1 gap-1">
              {tabs.map(tab => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-brand-700 hover:bg-brand-100'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>
    </div>
  )
}
