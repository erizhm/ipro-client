import { useNavigate, useLocation } from "react-router"

export default function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()

    const isActive = (path) => location.pathname === path

    return (
        <>
            <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 px-6 py-3 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                <div className="max-w-md mx-auto flex justify-between items-center">

                    <button
                        onClick={() => navigate('/profile/discovery')}
                        className="flex flex-col items-center gap-1 group"
                    >
                        <span className={`text-2xl transition-transform ${isActive('/profile/discovery') ? 'scale-125' : 'opacity-50 group-hover:opacity-100'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.712 4.33a9.027 9.027 0 0 1 1.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 0 0-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 0 1 0 9.424m-4.138-5.976a3.736 3.736 0 0 0-.88-1.388 3.737 3.737 0 0 0-1.388-.88m2.268 2.268a3.765 3.765 0 0 1 0 2.528m-2.268-4.796a3.765 3.765 0 0 0-2.528 0m4.796 4.796c-.181.506-.475.982-.88 1.388a3.736 3.736 0 0 1-1.388.88m2.268-2.268 4.138 3.448m0 0a9.027 9.027 0 0 1-1.306 1.652c-.51.51-1.064.944-1.652 1.306m0 0-3.448-4.138m3.448 4.138a9.014 9.014 0 0 1-9.424 0m5.976-4.138a3.765 3.765 0 0 1-2.528 0m0 0a3.736 3.736 0 0 1-1.388-.88 3.737 3.737 0 0 1-.88-1.388m2.268 2.268L7.288 19.67m0 0a9.024 9.024 0 0 1-1.652-1.306 9.027 9.027 0 0 1-1.306-1.652m0 0 4.138-3.448M4.33 16.712a9.014 9.014 0 0 1 0-9.424m4.138 5.976a3.765 3.765 0 0 1 0-2.528m0 0c.181-.506.475-.982.88-1.388a3.736 3.736 0 0 1 1.388-.88m-2.268 2.268L4.33 7.288m6.406 1.18L7.288 4.33m0 0a9.024 9.024 0 0 0-1.652 1.306A9.025 9.025 0 0 0 4.33 7.288" />
                            </svg>

                        </span>
                        <span className={`text-[8px] font-bold uppercase tracking-wider ${isActive('/profile/discovery') ? 'text-rose-500' : 'text-gray-400'}`}>
                            Connect
                        </span>
                    </button>

                    <button
                        onClick={() => navigate('/bond')}
                        className="flex flex-col items-center gap-1 group"
                    >
                        <span className={`text-2xl transition-transform ${isActive('/bond') ? 'scale-125' : 'opacity-50 group-hover:opacity-100'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                            </svg>

                        </span>
                        <span className={`text-[8px] font-bold uppercase tracking-wider ${isActive('/bond') ? 'text-rose-500' : 'text-gray-400'}`}>
                            Bonds
                        </span>
                    </button>

                    <button
                        onClick={() => navigate('/update-profile')}
                        className="flex flex-col items-center gap-1 group"
                    >
                        <span className={`text-2xl transition-transform ${isActive('/complete-profile') ? 'scale-125' : 'opacity-50 group-hover:opacity-100'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>

                        </span>
                        <span className={`text-[8px] font-bold uppercase tracking-wider ${isActive('/complete-profile') ? 'text-rose-500' : 'text-gray-400'}`}>
                            Profile
                        </span>
                    </button>

                </div>
            </div>
        </>
    )
}