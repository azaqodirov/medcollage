import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { SiteSettingsProvider } from '../../context/SiteSettingsContext.jsx'

export default function Layout() {
  return (
    <SiteSettingsProvider>
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </SiteSettingsProvider>
  )
}
