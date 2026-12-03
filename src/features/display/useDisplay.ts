import { useContext } from 'react'
import { DisplayContext } from './displayContext'

export const useDisplay = () => useContext(DisplayContext)
