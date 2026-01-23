import { useState } from 'react'
import { useNavigate } from 'react-router'
import http from '../helpers/http'
import Swal from 'sweetalert2'
import ProfileForm from '../components/ProfileForm'

export default function CompleteProfilePage() {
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
      formData.append('firstName', form.firstName)
      formData.append('lastName', form.lastName)
      formData.append('gender', form.gender)
      formData.append('lookingFor', form.lookingFor)
      formData.append('city', form.city)
      formData.append('dateOfBirth', form.dateOfBirth)
      formData.append('interest', form.interest)
      if (file) formData.append('photos', file)

      await http.post('/profile/me', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          'Content-Type': 'multipart/form-data',
        },
      })

      Swal.fire({
        icon: 'success',
        title: 'Profile Completed!',
        text: 'Now you can start discovering your match!',
        showConfirmButton: false,
        timer: 2000
      })

      navigate('/profile/discovery')
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Failed to Save Profile',
        text: error.response.data.message || 'An error occurred',
      })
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
      title="Complete Your Profile"
      buttonText="Save & Start Finding Matches"
    />
  )
}