import { useEffect, useState } from 'react'

export default function ProfileForm({ form, handleChange, handleFileChange, handleSubmit, loading, title, buttonText, showLogout = false, onLogout }) {
    const [selectedFileName, setSelectedFileName] = useState("")
    const [previewUrl, setPreviewUrl] = useState(null)

    useEffect(() => {
        if (form.photos) {
            setPreviewUrl(form.photos)
        }
    }, [form.photos])

    const handleLocalFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFileName(file.name)
            setPreviewUrl(URL.createObjectURL(file))
            handleFileChange(e)
        }
    }

    return (
        <div className="min-h-screen bg-rose-50 pb-32">
            <nav className="max-w-md mx-auto p-4 flex items-center justify-center bg-white shadow-sm rounded-b-[2rem] sticky top-0 z-10">
                <h1 className="text-2xl font-black text-rose-500 italic tracking-tighter">BucinHub</h1>
            </nav>

            <div className="max-w-md mx-auto mt-6">
                <div className="bg-white rounded-[3rem] shadow-2xl shadow-rose-200/40 overflow-hidden border border-white">

                    <div className="bg-gradient-to-b from-rose-30 to-white px-8 pt-10 pb-6 text-center">
                        <h2 className="text-2xl font-black text-rose-500 tracking-tight">{title}</h2>
                        <p className="text-sm text-gray-500 mt-2 px-4">
                            Help us know you better to find the best matches!
                        </p>
                    </div>

                    <div className="px-8 pb-10">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">First Name</label>
                                    <input name="firstName" type="text" value={form.firstName} onChange={handleChange} required className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">Last Name</label>
                                    <input name="lastName" type="text" value={form.lastName} onChange={handleChange} required className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">Gender</label>
                                    <select name="gender" onChange={handleChange} value={form.gender} required className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm">
                                        <option value="" disabled>Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">Looking For</label>
                                    <select name="lookingFor" onChange={handleChange} value={form.lookingFor} required className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm">
                                        <option value="" disabled>Select</option>
                                        <option value="female">Female</option>
                                        <option value="male">Male</option>
                                        <option value="both">Both</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">City</label>
                                <input name="city" type="text" value={form.city} onChange={handleChange} required placeholder="Jakarta" className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm" />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">Date of Birth</label>
                                <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} required className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all text-sm text-gray-600" />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">Your Photo</label>
                                <div className={`mt-1 flex flex-col items-center justify-center px-6 py-8 border-2 border-dashed rounded-2xl transition-all cursor-pointer relative ${selectedFileName ? 'border-rose-400 bg-rose-50/50' : 'border-rose-100 hover:bg-rose-50/30'}`}>

                                    {previewUrl ? (
                                        <img src={previewUrl} alt="preview" className="w-20 h-20 object-cover rounded-full mb-2 border-2 border-rose-200" />
                                    ) : (
                                        <svg className="mx-auto h-10 w-10 text-rose-300" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    )}

                                    <div className="text-center">
                                        <p className={`text-xs font-bold ${selectedFileName ? 'text-rose-600' : 'text-rose-500'}`}>
                                            {selectedFileName ? selectedFileName : "Click to upload a file"}
                                        </p>
                                        {selectedFileName && <p className="text-[10px] text-gray-400 mt-1">Tap to change file</p>}
                                    </div>

                                    <input
                                        type="file"
                                        onChange={handleLocalFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        accept="image/*"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1.5 ml-1">About Me</label>
                                <textarea name="interest" value={form.interest} onChange={handleChange} placeholder="What makes you... you?" rows="3" className="w-full px-4 py-3 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-rose-400 bg-gray-50/50 transition-all resize-none text-sm"></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-4 bg-gradient-to-br from-rose-500 via-rose-600 to-pink-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl shadow-rose-200 hover:brightness-110 active:scale-[0.97] transition-all disabled:opacity-50 disabled:scale-100"
                            >
                                {loading ? 'Processing...' : buttonText}
                            </button>

                            {showLogout && (
                                <button
                                    type="button"
                                    onClick={onLogout}
                                    className="w-full text-sm font-bold text-rose-400 py-2 hover:text-rose-600 transition-colors mt-2 underline decoration-rose-200 underline-offset-4"
                                >
                                    Logout from BucinHub
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}