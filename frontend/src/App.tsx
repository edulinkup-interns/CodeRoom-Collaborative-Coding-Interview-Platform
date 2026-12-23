import { Route, Routes } from "react-router-dom"
import LoginPage from "./page/Login.page"
import HomeLayout from "./layouts/Home.layout"
import SignIn from "./components/Auth/SignUn"

function App() {
  return (
    <Routes>
      {/* root route */}
      <Route path="/" element={<HomeLayout />} />

      {/* auth routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signIn" element={<SignIn />} />
    </Routes>
  )
}

export default App
