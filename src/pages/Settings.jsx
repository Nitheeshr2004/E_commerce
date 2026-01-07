import { useState } from 'react'
import { useUser } from '../context/UserContext'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const { addresses, preferences, addAddress, updateAddress, deleteAddress, setDefaultAddress, updatePreferences } = useUser()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('addresses')
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    isDefault: false,
  })

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      isDefault: false,
    })
    setEditingId(null)
    setShowAddressForm(false)
  }

  const handleAddressSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      updateAddress(editingId, formData)
    } else {
      const newAddr = addAddress(formData)
      if (formData.isDefault) {
        setDefaultAddress(newAddr.id)
      }
    }
    resetForm()
  }

  const handleEditAddress = (address) => {
    setFormData(address)
    setEditingId(address.id)
    setShowAddressForm(true)
  }

  const handlePreferenceChange = (key) => {
    updatePreferences({
      ...preferences,
      [key]: !preferences[key],
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">Account</p>
        <h1 className="text-2xl font-bold text-primary">Settings</h1>
        <p className="text-sm text-muted">Manage your addresses, preferences, and account settings.</p>
      </div>

      {/* Account Info */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-primary">Account Information</h2>
        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Name</p>
            <p className="text-sm font-semibold text-slate-900">{user?.name || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Email</p>
            <p className="text-sm font-semibold text-slate-900">{user?.email || 'Not provided'}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('addresses')}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition ${
              activeTab === 'addresses'
                ? 'border-b-2 border-accent text-primary'
                : 'text-muted hover:text-slate-600'
            }`}
          >
            Saved Addresses
          </button>
          <button
            onClick={() => setActiveTab('preferences')}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition ${
              activeTab === 'preferences'
                ? 'border-b-2 border-accent text-primary'
                : 'text-muted hover:text-slate-600'
            }`}
          >
            Preferences
          </button>
        </div>

        <div className="p-6">
          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              {!showAddressForm ? (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="w-full rounded-lg border-2 border-dashed border-accent bg-accent/5 px-4 py-3 text-sm font-semibold text-accent hover:bg-accent/10 transition"
                >
                  + Add New Address
                </button>
              ) : (
                <form onSubmit={handleAddressSubmit} className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-semibold text-primary">
                    {editingId ? 'Edit Address' : 'Add New Address'}
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Street Address"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Postal Code"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.isDefault}
                      onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                      className="rounded border-slate-200"
                    />
                    <span className="text-sm font-medium text-slate-700">Set as default address</span>
                  </label>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90 transition"
                    >
                      {editingId ? 'Update Address' : 'Add Address'}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Saved Addresses List */}
              {addresses.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900">{addresses.length} Saved Address{addresses.length !== 1 ? 'es' : ''}</h3>
                  {addresses.map((address) => (
                    <div key={address.id} className="rounded-lg border border-slate-200 p-4">
                      <div className="mb-3 flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-primary">{address.fullName}</h4>
                          <p className="text-xs text-muted">{address.phone}</p>
                        </div>
                        {preferences.defaultAddress === address.id && (
                          <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-700">
                        {address.street}, {address.city}, {address.state} {address.postalCode}, {address.country}
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => handleEditAddress(address)}
                          className="rounded px-3 py-1 text-xs font-semibold text-accent hover:bg-accent/10 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteAddress(address.id)}
                          className="rounded px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                        >
                          Delete
                        </button>
                        {preferences.defaultAddress !== address.id && (
                          <button
                            onClick={() => setDefaultAddress(address.id)}
                            className="rounded px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                          >
                            Set as Default
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {addresses.length === 0 && !showAddressForm && (
                <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                  <p className="text-sm text-muted">No addresses saved yet. Add your first address to get started.</p>
                </div>
              )}
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-4">
              <div className="space-y-4">
                <h3 className="font-semibold text-primary">Notifications</h3>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">Email Notifications</p>
                    <p className="text-xs text-muted">Receive order and account updates via email</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.emailNotifications}
                    onChange={() => handlePreferenceChange('emailNotifications')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">SMS Notifications</p>
                    <p className="text-xs text-muted">Get order updates and alerts via SMS</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.smsNotifications}
                    onChange={() => handlePreferenceChange('smsNotifications')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">Order Updates</p>
                    <p className="text-xs text-muted">Get notified about order status changes</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.orderUpdates}
                    onChange={() => handlePreferenceChange('orderUpdates')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">Promotions & Offers</p>
                    <p className="text-xs text-muted">Receive exclusive deals and promotional offers</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.promotions}
                    onChange={() => handlePreferenceChange('promotions')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">Newsletter</p>
                    <p className="text-xs text-muted">Subscribe to our weekly newsletter</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.newsletter}
                    onChange={() => handlePreferenceChange('newsletter')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="font-semibold text-primary">Security</h3>

                <label className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 p-4">
                  <div>
                    <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                    <p className="text-xs text-muted">Add an extra layer of security to your account</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.twoFactorEnabled}
                    onChange={() => handlePreferenceChange('twoFactorEnabled')}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
