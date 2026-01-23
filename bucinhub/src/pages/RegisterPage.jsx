import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import http from '../helpers/http'
import Swal from 'sweetalert2'

export default function RegisterPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            await http.post('/register', { email, password })
            Swal.fire({
                icon: 'success',
                title: 'Account Created!',
                text: 'Now login to find your match!',
            }).then(() => {
                navigate('/login')
            })
        } catch (err) {
            Swal.fire({ icon: 'error', title: err.response.data.message || 'Register Failed' })
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-violet-200 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-white/20">
                <div className="text-center mb-10">
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent mb-2">BucinHub</h1>
                    <p className="text-gray-600 font-medium">Join the community of love</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            className="w-full px-5 py-4 rounded-2xl border border-pink-100 focus:ring-2 focus:ring-rose-400 outline-none bg-white/50"
                            placeholder="your@email.com"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            className="w-full px-5 py-4 rounded-2xl border border-pink-100 focus:ring-2 focus:ring-rose-400 outline-none bg-white/50"
                            placeholder="••••••••"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:from-rose-600 transition-all">
                        Get Started
                    </button>
                </form>

                <div className="mt-10 text-center text-sm text-gray-600">
                    Have an account? <Link to="/login" className="text-rose-500 font-bold">Login</Link>
                </div>
            </div>
        </div>
    );
}