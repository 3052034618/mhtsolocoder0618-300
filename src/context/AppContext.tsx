import { createContext, useContext, useState, ReactNode } from 'react'
import { User, Archive, AccessRequest, Exhibition, ArchiveTheme, ArchivePerson, ArchivePlace } from '@/types'
import { archiveStore } from '@/data/mockData'

interface AppContextType {
  currentUser: User
  archives: Archive[]
  themes: ArchiveTheme[]
  people: ArchivePerson[]
  places: ArchivePlace[]
  accessRequests: AccessRequest[]
  exhibitions: Exhibition[]
  searchKeyword: string
  setSearchKeyword: (k: string) => void
  refreshData: () => void
  store: typeof archiveStore
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser] = useState<User>(archiveStore.getCurrentUser())
  const [archives, setArchives] = useState<Archive[]>(archiveStore.getAllArchives())
  const [themes] = useState<ArchiveTheme[]>(archiveStore.getAllThemes())
  const [people] = useState<ArchivePerson[]>(archiveStore.getAllPeople())
  const [places] = useState<ArchivePlace[]>(archiveStore.getAllPlaces())
  const [accessRequests, setAccessRequests] = useState<AccessRequest[]>(archiveStore.getAccessRequests())
  const [exhibitions, setExhibitions] = useState<Exhibition[]>(archiveStore.getExhibitions())
  const [searchKeyword, setSearchKeyword] = useState('')

  const refreshData = () => {
    setArchives(archiveStore.getAllArchives())
    setAccessRequests(archiveStore.getAccessRequests())
    setExhibitions(archiveStore.getExhibitions())
  }

  return (
    <AppContext.Provider value={{
      currentUser, archives, themes, people, places,
      accessRequests, exhibitions, searchKeyword, setSearchKeyword,
      refreshData, store: archiveStore,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
