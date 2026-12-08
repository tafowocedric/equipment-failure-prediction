import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'

// Each page loads only when it is opened, so the first screen appears faster
const Overview = lazy(() => import('./pages/Overview'))
const Predict = lazy(() => import('./pages/Predict'))
const History = lazy(() => import('./pages/History'))
const Model = lazy(() => import('./pages/Model'))
const Data = lazy(() => import('./pages/Data'))
const Admin = lazy(() => import('./pages/Admin'))

export default function App() {
  return (
    <Suspense>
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
    </Suspense>
  )
}
