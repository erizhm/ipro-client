import { createSlice } from '@reduxjs/toolkit'
import http from '../helpers/http'

const initialState = {
    profiles: [],
    isLoading: false,
    error: null
}

export const discoverySlice = createSlice({
    name: "discovery",
    initialState,
    reducers: {
        fetchDiscoveryStart: (state) => {
            state.isLoading = true
            state.error = null
        },
        fetchDiscoverySuccess: (state, action) => {
            state.isLoading = false
            state.profiles = action.payload
        },
        fetchDiscoveryFailure: (state, action) => {
            state.isLoading = false
            state.error = action.payload
        },
        removeProfile: (state, action) => {
            state.profiles = state.profiles.filter(p => p.userId !== action.payload)
        }
    }
})

export const { 
    fetchDiscoveryStart, 
    fetchDiscoverySuccess, 
    fetchDiscoveryFailure, 
    removeProfile 
} = discoverySlice.actions

export default discoverySlice.reducer

export const fetchProfiles = () => {
    return async (dispatch) => {
        dispatch(fetchDiscoveryStart())
        try {
            const { data } = await http.get('/profile/discovery', {
                headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
            })
            dispatch(fetchDiscoverySuccess(data))
        } catch (error) {
            dispatch(fetchDiscoveryFailure(error.response.data.message || "Failed to fetch"))
        }
    }
}