import { BrowserRouter, Route, Routes } from "react-router"
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import CompleteProfilePage from './pages/CompleteProfilePage'
import DiscoveryPage from './pages/DiscoveryPage'
import { AuthProtected, PublicOnly } from './components/AuthGuard'
import BondsPage from './pages/BondPage'
import UpdateProfilePage from './pages/UpdateProfilePage'

function App() {

  return (

    <BrowserRouter>
      <Routes>

        <Route element={<PublicOnly />}>
          <Route path='/register' element={<RegisterPage />} />
          <Route path='/login' element={<LoginPage />} />
        </Route>

        <Route element={<AuthProtected />}>
          <Route path="/complete-profile" element={<CompleteProfilePage />} />
          <Route path="/profile/discovery" element={<DiscoveryPage />} />
          <Route path="/bond" element={<BondsPage />} />
          <Route path="/update-profile" element={<UpdateProfilePage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
