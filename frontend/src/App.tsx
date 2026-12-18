import './App.css'
import Login from './components/Auth/Login.tsx'
import IntervieweeDashboard from './components/Dashboard/IntervieweeDashboard.tsx'
import InterviewerDashboard from './components/Dashboard/interviewerDashboard.tsx'

function App() {


  return (
  <>
    <Login />
    <IntervieweeDashboard/>
    <InterviewerDashboard/>
  </>
  )
}

export default App
