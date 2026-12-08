import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Admin from './pages/Admin'
import Data from './pages/Data'
import History from './pages/History'
import Model from './pages/Model'
import Overview from './pages/Overview'
import Predict from './pages/Predict'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="predict" element={<Predict />} />
        <Route path="history" element={<History />} />
        <Route path="model" element={<Model />} />
        <Route path="data" element={<Data />} />
        <Route path="admin" element={<Admin />} />
      </Route>
    </Routes>
  )
}
