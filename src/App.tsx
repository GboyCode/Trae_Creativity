import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteShell } from '@/components/site/SiteFrame'
import AboutPage from '@/pages/AboutPage'
import CraftDetailPage from '@/pages/CraftDetailPage'
import CraftsPage from '@/pages/CraftsPage'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'
import RegionDetailPage from '@/pages/RegionDetailPage'
import RegionsPage from '@/pages/RegionsPage'
import TutorialDetailPage from '@/pages/TutorialDetailPage'
import TutorialsPage from '@/pages/TutorialsPage'
import TopicsPage from '@/pages/TopicsPage'

export default function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/regions" element={<RegionsPage />} />
          <Route path="/regions/:regionSlug" element={<RegionDetailPage />} />
          <Route path="/crafts" element={<CraftsPage />} />
          <Route path="/crafts/:craftSlug" element={<CraftDetailPage />} />
          <Route path="/tutorials" element={<TutorialsPage />} />
          <Route path="/tutorials/:tutorialSlug" element={<TutorialDetailPage />} />
          <Route path="/topics" element={<TopicsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}
