import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Result from './pages/Result'

function App() {
    return (
        <div className="min-height-screen bg-slate-50">
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/result" element={<Result />} />
            </Routes>
        </div>
    )
}

export default App
