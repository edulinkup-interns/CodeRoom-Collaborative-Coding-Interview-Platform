import { Route, Routes } from "react-router-dom"
import Home from "./page/Home.page"
import LoginPage from "./page/Login.page"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default App
