import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import Dashboard from '@/pages/Dashboard'
import ArchiveList from '@/pages/ArchiveList'
import ArchiveDetail from '@/pages/ArchiveDetail'
import ArchiveUpload from '@/pages/ArchiveUpload'
import Timeline from '@/pages/Timeline'
import Geography from '@/pages/Geography'
import Themes from '@/pages/Themes'
import Exhibitions from '@/pages/Exhibitions'
import ExhibitionDetail from '@/pages/ExhibitionDetail'
import AccessRequests from '@/pages/AccessRequests'
import People from '@/pages/People'
import EmbeddedExhibition from '@/pages/EmbeddedExhibition'

export default function App() {
  return (
    <Routes>
      <Route path="/embed/exhibition/:id" element={<EmbeddedExhibition />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/archives" element={<ArchiveList />} />
        <Route path="/archives/:id" element={<ArchiveDetail />} />
        <Route path="/upload" element={<ArchiveUpload />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/geography" element={<Geography />} />
        <Route path="/themes" element={<Themes />} />
        <Route path="/themes/:id" element={<Themes />} />
        <Route path="/exhibitions" element={<Exhibitions />} />
        <Route path="/exhibitions/:id" element={<ExhibitionDetail />} />
        <Route path="/requests" element={<AccessRequests />} />
        <Route path="/people" element={<People />} />
      </Route>
    </Routes>
  )
}
