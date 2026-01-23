const DiscoveryCard = ({ profile, index, total, onAction }) => {
  return (
    
    <div 
      className="absolute inset-x-0 inset-y-0 transition-all duration-500"
      style={{ 
        zIndex: total - index,
        display: index > 1 ? 'none' : 'block',
        transform: `scale(${1 - index * 0.05}) translateY(${index * 15}px)`,
      }}
    >
      <div className="relative h-full w-full bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/50">
        <img 
          src={profile.photos || 'https://via.placeholder.com/400x600?text=No+Photo'} 
          alt={profile.firstName}
          className="w-full h-full object-cover"
        />

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-32 px-8 pb-10 text-white">
          <h2 className="text-3xl font-extrabold tracking-tight">
            {profile.firstName} {profile.lastName}
          </h2>
          
          <div className="flex items-center gap-1.5 text-[10px] font-black opacity-90 mt-2 bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md uppercase tracking-[0.15em]">
            📍 {profile.city}
          </div>

          <p className="mt-4 text-sm leading-relaxed italic opacity-90 line-clamp-2 pr-4">
            "{profile.interest || 'Let’s get to know each other!'}"
          </p>
        </div>
      </div>

      <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-6 z-50">
        <button 
          onClick={() => onAction(profile.userId, 'pass')}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl hover:bg-gray-50 active:scale-90 transition-all border-4 border-rose-50"
        >
          <span className="text-gray-400 text-3xl font-light">✕</span>
        </button>

        <button 
          onClick={() => onAction(profile.userId, 'like')}
          className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all border-4 border-rose-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-8 h-8">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default DiscoveryCard