import { useState } from 'react'
import Layout from './components/Layout'
import FinanceForm from './pages/FinanceForm'
import CaseList from './pages/CaseList'
import Dashboard from './pages/Dashboard'

const TAB_IDS = ['form', 'cases', 'dashboard']
const tabFromHash = () => {
  const h = window.location.hash.replace('#', '')
  return TAB_IDS.includes(h) ? h : 'form'
}

export default function App() {
  // จำหน้าที่เปิดไว้ใน URL (#cases ฯลฯ) รีเฟรชแล้วไม่เด้งกลับหน้าแรก
  const [tab, setTabState] = useState(tabFromHash)
  const setTab = t => { setTabState(t); window.history.replaceState(null, '', '#' + t) }
  const [refreshKey, setRefreshKey] = useState(0)

  const handleSaved = () => {
    setRefreshKey(k => k + 1)
    setTab('cases')
  }

  return (
    <Layout activeTab={tab} onTabChange={setTab}>
      {tab === 'form'      && <FinanceForm onSaved={handleSaved} />}
      {tab === 'cases'     && <CaseList key={refreshKey} />}
      {tab === 'dashboard' && <Dashboard />}
    </Layout>
  )
}
