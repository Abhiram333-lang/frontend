import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ClassPage from './pages/ClassPage'
import About from './pages/About'


export default function App() {
return (
<>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/class" element={<ClassPage />} />
<Route path="/about" element={<About />} />
</Routes>
</>
)
}