import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const UserContext = createContext()

export function UserProvider({ children }) {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState([])
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    promotions: false,
    newsletter: true,
    twoFactorEnabled: false,
    defaultAddress: null,
  })

  // Load from localStorage
  useEffect(() => {
    if (user?.id) {
      const savedAddresses = localStorage.getItem(`user_addresses_${user.id}`)
      const savedPreferences = localStorage.getItem(`user_preferences_${user.id}`)
      
      if (savedAddresses) {
        setAddresses(JSON.parse(savedAddresses))
      }
      if (savedPreferences) {
        setPreferences(JSON.parse(savedPreferences))
      }
    }
  }, [user?.id])

  // Save addresses to localStorage
  const updateAddresses = (newAddresses) => {
    setAddresses(newAddresses)
    if (user?.id) {
      localStorage.setItem(`user_addresses_${user.id}`, JSON.stringify(newAddresses))
    }
  }

  // Save preferences to localStorage
  const updatePreferences = (newPreferences) => {
    setPreferences(newPreferences)
    if (user?.id) {
      localStorage.setItem(`user_preferences_${user.id}`, JSON.stringify(newPreferences))
    }
  }

  const addAddress = (address) => {
    const newAddress = {
      id: Date.now(),
      ...address,
      createdAt: new Date().toISOString(),
    }
    updateAddresses([...addresses, newAddress])
    return newAddress
  }

  const updateAddress = (id, updatedAddress) => {
    const updated = addresses.map((addr) =>
      addr.id === id ? { ...addr, ...updatedAddress } : addr
    )
    updateAddresses(updated)
  }

  const deleteAddress = (id) => {
    const filtered = addresses.filter((addr) => addr.id !== id)
    updateAddresses(filtered)
    
    // If deleted address was default, clear default
    if (preferences.defaultAddress === id) {
      updatePreferences({ ...preferences, defaultAddress: null })
    }
  }

  const setDefaultAddress = (id) => {
    updatePreferences({ ...preferences, defaultAddress: id })
  }

  return (
    <UserContext.Provider
      value={{
        addresses,
        preferences,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        updatePreferences,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}
