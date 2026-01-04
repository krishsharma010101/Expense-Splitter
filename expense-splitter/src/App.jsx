import { useState } from 'react'
import { Routes, Route , Navigate} from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GroupDashboard from './pages/GroupDashboard';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import ProtectedRoute from "./components/ProtectedRoute";
import Signup from './pages/Signup';
import Groups from './pages/Groups';
import InsightsDashboard from './components/InsightsDashboard';

function App() {
  return (
    <>
    <div className="min-h-screen bg-violet-200">
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/groups" element={<ProtectedRoute><Navbar/><Groups/></ProtectedRoute>}/>
      <Route path="/groups/:groupId" element={<ProtectedRoute><GroupDashboard /></ProtectedRoute>}/>
      <Route path="/insights" element={<ProtectedRoute><Navbar/><InsightsDashboard /></ProtectedRoute>}/>
      <Route path="*" element={<Login />} />
     </Routes>
     </div>
     </>
  )
}

export default App
