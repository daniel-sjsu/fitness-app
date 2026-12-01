import { Navigate, Route, Routes } from 'react-router'
import AppShell from './AppShell'
import HomePage from '../features/home/HomePage'
import WorkoutPage from '../features/workout/WorkoutPage'
import HistoryPage from '../features/history/HistoryPage'
import StatsPage from '../features/stats/StatsPage'
import MorePage from '../features/more/MorePage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="workout" element={<WorkoutPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="more" element={<MorePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
