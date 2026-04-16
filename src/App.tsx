import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ExportReport from './pages/ExportReport'
import ShareConfig from './pages/ShareConfig'
import KnowledgeBase from './pages/KnowledgeBase'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="export" element={<ExportReport />} />
          <Route path="share" element={<ShareConfig />} />
          <Route path="knowledge" element={<KnowledgeBase />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
