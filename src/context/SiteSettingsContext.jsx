import { createContext, useContext } from 'react'
import { useSiteSettings as useSiteSettingsFetch } from '../hooks/useCms.js'

const SiteSettingsContext = createContext({ data: null, loading: true, error: null })

export function SiteSettingsProvider({ children }) {
  const state = useSiteSettingsFetch()
  return <SiteSettingsContext.Provider value={state}>{children}</SiteSettingsContext.Provider>
}

export function useSiteSettingsContext() {
  return useContext(SiteSettingsContext)
}
