import { configureStore } from '@reduxjs/toolkit'
import discoveryReducer from './discovery/discoverySlice.js'

export const store = configureStore({
  reducer: {
    discovery: discoveryReducer,
  },
})