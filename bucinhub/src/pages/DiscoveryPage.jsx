import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import http from '../helpers/http'
import Swal from 'sweetalert2'
import DiscoveryCard from '../components/DiscoveryCard'
import { fetchProfiles, removeProfile } from '../discovery/discoverySlice'

export default function DiscoveryPage() {
    const dispatch = useDispatch()
    
    const { profiles, isLoading } = useSelector((state) => state.discovery)

    useEffect(() => {
        dispatch(fetchProfiles())
    }, [dispatch])

    const handleAction = async (id, action) => {
        dispatch(removeProfile(id))

        if (action === 'like') {
            try {
                await http.post(`/bond/${id}`, {}, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
                })
            } catch (error) {
                Swal.fire({ icon: 'error', title: 'Failed', text: error.response.data.message })
            }
        }
    }

    if (isLoading) return (
        <div className="min-h-screen flex items-center justify-center bg-rose-50 text-rose-500 font-bold animate-pulse">
            Looking for your match...
        </div>
    )

    return (
        <div className="min-h-screen bg-rose-50 pb-32">

            <nav className="max-w-md mx-auto p-2 flex items-center justify-center bg-white shadow-sm rounded-b-[2rem] relative">
                <h1 className="text-2xl font-black text-rose-500 italic">BucinHub</h1>
            </nav>

            <div className="max-w-md mx-auto px-6 mt-8 relative h-[65vh]">
                {profiles.length > 0 ? (
                    profiles.map((profile, index) => (
                        <DiscoveryCard
                            key={profile.userId}
                            profile={profile}
                            index={index}
                            total={profiles.length}
                            onAction={handleAction}
                        />
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                        <div className="text-6xl mb-4">🙊</div>
                        <h3 className="text-xl font-bold text-gray-800">No more results!</h3>
                        <p className="text-gray-500 mt-2 px-10 text-sm">No matches around you right now.</p>
                        <button
                            onClick={() => dispatch(fetchProfiles())}
                            className="mt-6 px-8 py-3 bg-rose-500 text-white rounded-full font-bold shadow-md hover:bg-rose-600 transition-colors"
                        >
                            Find Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}