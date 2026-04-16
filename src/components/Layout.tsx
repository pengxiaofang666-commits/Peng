import { Outlet } from 'react-router-dom'
import TopBar from './TopBar'
import GlobalSidebar from './GlobalSidebar'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background flex font-sans overflow-hidden">
      {/* Global Left Sidebar */}
      <GlobalSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative h-screen">
        <TopBar />
        <div className="pt-14 flex-1 flex overflow-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
