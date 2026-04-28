import { Route, Routes, BrowserRouter as Router } from "react-router-dom"
import Login from "./Components/Login"
import Auth from "./Components/Auth"
import Home from "./Components/Home"
import Account from "./Components/Account"
import Room from "./Components/Room"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/auth" element={<Auth/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/user" element={<Account/>}/>
        <Route path="/room/:roomID" element={<Room/>}/>
      </Routes>
    </Router>
  )
}

export default App