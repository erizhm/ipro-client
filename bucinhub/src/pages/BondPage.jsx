import { useEffect, useState } from 'react'
import http from '../helpers/http'
import Swal from 'sweetalert2'

export default function BondsPage() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)
  
  const myEmail = localStorage.getItem('user_email')

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await http.get('/bond', {
        headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
      })
      setMatches(data.matches || []) 
    } catch (error) {
      Swal.fire('Error', 'Failed to load your bonds', 'error')
    } finally {
      setLoading(false)
    }
  }

const handleGeneratePlan = async (id) => {
    Swal.fire({ title: 'BucinHub is thinking...', text: 'Crafting the perfect date for both of you...', didOpen: () => Swal.showLoading() })
    try {
      const { data } = await http.patch(`/bond/${id}/generate-plan`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
      })
      
      setMatches(prev => prev.map(m => m.id === id ? { ...m, datePlan: data.datePlan } : m))
      setExpandedId(id)
      Swal.close()
    } catch (error) {
      Swal.fire('Error', 'Failed to generate plan', 'error');
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

return (
    <div className="min-h-screen bg-rose-50 pb-32">
      <div className="max-w-md mx-auto">
        <nav className="max-w-md mx-auto p-2 flex items-center justify-center bg-white shadow-sm rounded-b-[2rem] relative">
                <h1 className="text-2xl font-black text-rose-500 italic">BucinHub</h1>
            </nav>

        <div className="space-y-4">
          {matches.length > 0 ? (
            matches.map((item) => {
              const partner = item.Receiver?.email === localStorage.getItem('email') 
                              ? item.Sender.Profile 
                              : item.Receiver.Profile

              const isExpanded = expandedId === item.id

              return (
                <div key={item.id} className="bg-white p-5 rounded-[2rem] shadow-sm border border-white mt-8 flex flex-col gap-4 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <img src={partner?.photos} className="w-16 h-16 rounded-2xl object-cover ring-4 ring-rose-50" alt="profile" />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">{partner?.firstName} {partner?.lastName}</h3>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Matched Bond</p>
                      </div>
                    </div>
                  </div>

                  {item.datePlan && isExpanded && (
                    <div className="bg-gradient-to-br from-rose-50 to-orange-50 p-6 rounded-3xl border border-rose-100 animate-in fade-in slide-in-from-top duration-300">
                      <p className="text-[10px] font-black text-rose-400 mb-3 uppercase tracking-[0.2em]">Your Dating Itinerary</p>
                      <div className="text-sm text-gray-700 leading-relaxed italic" dangerouslySetInnerHTML={{ __html: item.datePlan.trim() }}>
                      </div>
                    </div>
                  )}

                  <button 
                    onClick={() => item.datePlan ? setExpandedId(isExpanded ? null : item.id) : handleGeneratePlan(item.id)}
                    className={`w-full py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-95 flex items-center justify-center gap-2 ${
                      item.datePlan 
                        ? (isExpanded ? 'bg-gray-100 text-gray-500' : 'bg-gray-800 text-white shadow-lg shadow-gray-200')
                        : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-200'
                    }`}
                  >
                    {item.datePlan 
                      ? (isExpanded ? 'Close Plan' : '📂 View Saved Plan') 
                      : '🪄 Plan Our Date'}
                  </button>
                </div>
              )
            })
          ) : (
            <div className="text-center py-20 mt-8 bg-white/50 rounded-3xl border-2 border-dashed border-rose-200">
              <p className="text-gray-400 font-medium">No bonds yet. Keep swiping! ❤️</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )

}