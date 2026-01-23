import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import http from '../helpers/http'
import Swal from 'sweetalert2'
import { GoogleLogin } from '@react-oauth/google'

export default function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLoginSuccess = (data) => {
        console.log("Struktur data dari Backend:", data);
        localStorage.setItem('access_token', data.access_token)
        localStorage.setItem('user_id', data.userId || data.id)
        localStorage.setItem('email', data.email)

        if (!data.hasProfile) {
            Swal.fire({
                icon: 'info',
                title: 'Welcome Aboard!',
                text: 'Complete your profile first to start matching.',
            })
            navigate('/complete-profile')
        } else {
            navigate('/profile/discovery')
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const { data } = await http.post('/login', { email, password })
            handleLoginSuccess(data)
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: error.response?.data?.message || 'Email or password is incorrect',
            })
        }
    }

    async function handleGoogleLogin(credentialResponse) {
        try {
            const { data } = await http.post('/google-login', {}, {
                headers: {
                    token: credentialResponse.credential
                }
            })
            handleLoginSuccess(data);
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Google Login Failed',
                text: error.response?.data?.message || 'An error occurred while logging in with Google',
            })
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-200 to-violet-200 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-white/20">

                <div className="text-center mb-10">
                    <h1 className="text-5xl font-extrabold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent mb-2">
                        BucinHub
                    </h1>
                    <p className="text-gray-600 font-medium">Welcome back, Soulmate!</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="w-full px-5 py-4 rounded-2xl border border-pink-100 focus:ring-2 focus:ring-rose-400 outline-none bg-white/50 transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-5 py-4 rounded-2xl border border-pink-100 focus:ring-2 focus:ring-rose-400 outline-none bg-white/50 transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:from-rose-600 hover:to-pink-600 transform hover:scale-[1.02] active:scale-95 transition-all"
                    >
                        Sign In
                    </button>
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white/0 px-2 text-gray-500 backdrop-blur-sm font-semibold">Or continue with</span>
                    </div>
                </div>

                <div className='w-full flex items-center justify-center gap-3 bg-white border border-gray-200 text-gray-700 font-semibold py-3 rounded-2xl hover:bg-gray-50 transition-all shadow-sm'>
                    <GoogleLogin
                        onSuccess={handleGoogleLogin}
                        onError={() => {
                            Swal.fire({ icon: 'error', title: 'Google Login Failed' });
                        }}
                        useOneTap
                        shape="circle"
                    />
                </div>

                <div className="mt-8 text-center text-sm text-gray-600">
                    Don’t have an account yet?
                    <Link to="/register" className="text-rose-500 font-bold hover:underline ml-1">
                        Sign Up Now
                    </Link>
                </div>
            </div>
        </div>
    );
}