import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import http from '../helpers/http'
import Swal from 'sweetalert2'
import ProfileForm from '../components/ProfileForm'

export default function UpdateProfilePage() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        gender: '',
        lookingFor: '',
        city: '',
        dateOfBirth: '',
        interest: '',
    })

    const [file, setFile] = useState(null)

    const handleLogout = () => {
        Swal.fire({
            title: 'Log Out?',
            text: "See you later, buciners!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#f43f5e',
            confirmButtonText: 'Yes, Logout'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('access_token')
                navigate('/login')
            }
        })
    }

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await http.get('/profile/me', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
                })
                if (data.dateOfBirth) {
                    data.dateOfBirth = data.dateOfBirth.split('T')[0]
                }
                setForm(data)
            } catch (error) {
                Swal.fire('Error', 'Failed to load profile data', 'error')
            }
        }
        fetchProfile()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
    }

    const handleFileChange = (e) => {
        setFile(e.target.files[0])
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            Object.keys(form).forEach(key => {
                formData.append(key, form[key])
            })
            if (file) formData.append('photos', file)

            await http.put('/profile/me', formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('access_token')}`,
                    'Content-Type': 'multipart/form-data',
                },
            })

            Swal.fire('Updated!', 'Your profile has been updated.', 'success')
            navigate('/profile/discovery')
        } catch (error) {
            Swal.fire('Error', error.response?.data?.message || 'Update failed', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <ProfileForm
            form={form}
            handleChange={handleChange}
            handleFileChange={handleFileChange}
            handleSubmit={handleSubmit}
            loading={loading}
            title="Update Your Profile"
            buttonText="Update Profile"
            showLogout={true}
            onLogout={handleLogout}
        />
    )
}