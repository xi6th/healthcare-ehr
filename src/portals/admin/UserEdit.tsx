'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { User, UserRole } from '@/contexts/AuthContext'
import { useAuth } from '@/contexts/AuthContext'
import { Avatar } from '@/components/ui/Avatar'
import { EditPage } from '@/components/ui/EditPage'
import { Field, Input, Select } from '@/components/ui/Field'
import { FormSection } from '@/components/ui/FormSection'
import { Badge } from '@/components/ui/parts'

export function UserEdit() {
  const params = useParams()
  const { user: currentUser, getUserById, addUser, updateUser } = useAuth()
  // On /admin/users/new there is no [id] segment, so params.id is undefined.
  const isEditMode = Boolean(params.id) && params.id !== 'new'

  const [initial, setInitial] = useState({
    name: '',
    email: '',
    role: 'doctor' as UserRole,
    department: '',
    password: '',
    confirmPassword: '',
    permissions: [] as string[]
  })
  const [formData, setFormData] = useState(initial)

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Load user data in edit mode
  useEffect(() => {
    if (isEditMode && params.id) {
      const user = getUserById(params.id as string)
      if (user) {
        const saved = {
          name: user.name,
          email: user.email,
          role: user.role,
          department: user.department || '',
          password: '',
          confirmPassword: '',
          permissions: user.permissions || []
        }
        setInitial(saved)
        setFormData(saved)
      }
    }
  }, [isEditMode, params.id, getUserById])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!isEditMode && !formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) {
      return false
    }

    try {
      if (isEditMode && params.id) {
        // Update existing user
        updateUser(params.id as string, {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          department: formData.department,
        })
      } else {
        // Create new user
        addUser({
          name: formData.name,
          email: formData.email,
          role: formData.role,
          department: formData.department,
          password: formData.password
        })
      }

      setSaveSuccess(true)
    } catch (error) {
      console.error('Failed to save user:', error)
      return false
    }
  }

  const roleTone = {
    admin: 'rose',
    doctor: 'green',
    nurse: 'green',
    receptionist: 'sky',
    patient: 'neutral'
  } as const

  return (
    <EditPage
      backLabel="Users"
      backHref="/admin/users"
      redirectTo="/admin/users"
      redirectDelay={1500}
      noun="user"
      submitOnEnter
      isNew={!isEditMode}
      dirty={!saveSuccess && JSON.stringify(formData) !== JSON.stringify(initial)}
      title={isEditMode ? 'Edit User' : 'Add New User'}
      subtitle={isEditMode ? 'Update user information and permissions' : 'Create a new system user account'}
      tabs={[{ id: 'account', label: 'Account' }]}
      tab="account"
      onTab={() => undefined}
      onSave={handleSave}
      onDiscard={() => {
        setFormData(initial)
        setErrors({})
      }}
    >
      {saveSuccess && (
        <div role="status" className="mb-6 flex items-center gap-3 rounded-xl border border-forest-3/25 bg-mint p-4">
          <CheckCircle className="h-5 w-5 text-forest-3" />
          <span className="font-medium text-forest-3">
            User {isEditMode ? 'updated' : 'created'} successfully! Redirecting...
          </span>
        </div>
      )}

      <FormSection title="Basic Information">
        <Field label="Full Name" required error={errors.name}>
          <Input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} invalid={!!errors.name} placeholder="John Doe" aria-label="Full Name" />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} invalid={!!errors.email} placeholder="john@medipulse.ai" aria-label="Email Address" />
        </Field>
      </FormSection>

      <FormSection title="Role & Department">
        <Field label="Role" required>
          <Select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })} aria-label="Role">
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Nurse</option>
            <option value="receptionist">Receptionist</option>
            <option value="patient">Patient</option>
          </Select>
        </Field>
        <Field label="Department" required error={errors.department}>
          <Input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} invalid={!!errors.department} placeholder="General Medicine" aria-label="Department" />
        </Field>

        {/* Role Preview */}
        <div className="col-span-full rounded-xl bg-surface-2 p-4">
          <p className="mb-2 text-[13px] text-fg-muted">Preview:</p>
          <div className="flex items-center gap-3">
            <Avatar name={formData.name || '?'} size={40} />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold">{formData.name || 'User Name'}</p>
              <p className="truncate text-[13px] text-fg-muted">{formData.email || 'email@example.com'}</p>
            </div>
            <span className="ml-auto">
              <Badge tone={roleTone[formData.role] ?? 'neutral'}>{formData.role}</Badge>
            </span>
          </div>
        </div>
      </FormSection>

      <FormSection
        title={isEditMode ? 'Change Password (Optional)' : 'Password'}
        description={isEditMode ? 'Leave password fields empty to keep the current password unchanged.' : undefined}
      >
        <Field label="Password" required={!isEditMode} error={errors.password}>
          <Input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} invalid={!!errors.password} placeholder="••••••••" aria-label="Password" />
        </Field>
        <Field label="Confirm Password" error={errors.confirmPassword}>
          <Input type="password" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} invalid={!!errors.confirmPassword} placeholder="••••••••" aria-label="Confirm Password" />
        </Field>
      </FormSection>
    </EditPage>
  )
}
