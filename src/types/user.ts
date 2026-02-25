// types/user.ts

// ========== USER CORE TYPES ==========

export type UserRole = 
  | 'admin' 
  | 'doctor' 
  | 'nurse' 
  | 'staff' 
  | 'receptionist' 
  | 'technician' 
  | 'pharmacist' 
  | 'patient' 
  | 'guest'

export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending' | 'offline' | 'online' | 'away'
export type UserGender = 'male' | 'female' | 'other' | 'prefer-not-to-say'
export type UserBloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export interface User {
  id: number
  name: string
  email: string
  phone?: string
  role: UserRole
  status: UserStatus
  avatar?: string
  
  // Personal Information
  firstName?: string
  lastName?: string
  dateOfBirth?: string
  gender?: UserGender
  bloodGroup?: UserBloodGroup
  
  // Professional Information
  department?: string
  specialization?: string
  qualifications?: string[]
  experience?: number
  licenseNumber?: string
  joinDate?: string
  
  // Contact Information
  address?: Address
  emergencyContact?: EmergencyContact
  socialLinks?: SocialLinks
  
  // Preferences
  preferences?: UserPreferences
  notifications?: NotificationSettings
  privacy?: PrivacySettings
  
  // Metadata
  tags?: string[]
  notes?: string
  metadata?: Record<string, any>
  
  // Timestamps
  createdAt: string
  updatedAt?: string
  lastLogin?: string
  lastActive?: string
  deletedAt?: string
  
  // Security
  emailVerified: boolean
  phoneVerified: boolean
  twoFactorEnabled: boolean
  loginAttempts?: number
  lockedUntil?: string
}

// ========== ADDRESS TYPES ==========

export interface Address {
  street?: string
  city?: string
  state?: string
  country?: string
  postalCode?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
  email?: string
  address?: Address
}

export interface SocialLinks {
  facebook?: string
  twitter?: string
  linkedin?: string
  instagram?: string
  website?: string
}

// ========== PREFERENCES ==========

export interface UserPreferences {
  language: string
  theme: 'light' | 'dark' | 'system'
  timezone: string
  dateFormat: string
  timeFormat: '12h' | '24h'
  firstDayOfWeek: 'monday' | 'sunday'
  dashboardLayout?: string
  defaultView?: string
  itemsPerPage?: number
}

export interface NotificationSettings {
  email: boolean
  sms: boolean
  push: boolean
  inApp: boolean
  
  // Specific notifications
  appointmentReminders: boolean
  prescriptionUpdates: boolean
  labResults: boolean
  billingAlerts: boolean
  systemUpdates: boolean
  
  // Frequency
  digestFrequency?: 'daily' | 'weekly' | 'never'
  quietHours?: {
    enabled: boolean
    start: string
    end: string
  }
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'contacts'
  showEmail: boolean
  showPhone: boolean
  showOnlineStatus: boolean
  allowDataSharing: boolean
  allowAnalytics: boolean
}

// ========== AUTHENTICATION TYPES ==========

export interface AuthSession {
  id: number
  userId: number
  token: string
  refreshToken: string
  deviceInfo?: DeviceInfo
  ipAddress?: string
  createdAt: string
  expiresAt: string
  lastActivity?: string
}

export interface DeviceInfo {
  deviceId?: string
  deviceType: 'mobile' | 'tablet' | 'desktop' | 'other'
  browser?: string
  os?: string
  model?: string
  pushToken?: string
}

export interface LoginHistory {
  id: number
  userId: number
  timestamp: string
  ipAddress: string
  deviceInfo?: DeviceInfo
  location?: string
  success: boolean
  failureReason?: string
}

// ========== PATIENT SPECIFIC TYPES ==========

export interface Patient extends User {
  role: 'patient'
  patientId: string
  primaryPhysician?: number
  insuranceInfo?: InsuranceInfo
  medicalHistory?: MedicalHistory[]
  allergies?: Allergy[]
  medications?: CurrentMedication[]
  emergencyInstructions?: string
  advanceDirectives?: string
  organDonor?: boolean
  preferredPharmacy?: string
}

export interface InsuranceInfo {
  provider: string
  policyNumber: string
  groupNumber?: string
  coverageStart: string
  coverageEnd: string
  copay?: number
  deductible?: number
  primaryHolder?: string
  relationship?: string
}

export interface MedicalHistory {
  id: number
  condition: string
  diagnosedDate: string
  resolvedDate?: string
  status: 'active' | 'resolved' | 'managed'
  notes?: string
  doctor?: string
  hospital?: string
}

export interface Allergy {
  id: number
  allergen: string
  reaction: string
  severity: 'mild' | 'moderate' | 'severe'
  diagnosedDate: string
  notes?: string
}

export interface CurrentMedication {
  id: number
  name: string
  dosage: string
  frequency: string
  startDate: string
  endDate?: string
  prescribedBy: string
  pharmacy?: string
  refills?: number
}

// ========== DOCTOR SPECIFIC TYPES ==========

export interface Doctor extends User {
  role: 'doctor'
  doctorId: string
  specialization: string
  subSpecialties?: string[]
  qualifications: string[]
  experience: number
  licenseNumber: string
  licenseExpiry?: string
  boardCertifications?: string[]
  languages?: string[]
  consultationFee?: number
  availability?: Availability[]
  patients?: number[]
  rating?: number
  reviews?: Review[]
}

export interface Availability {
  id: number
  dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'
  startTime: string
  endTime: string
  slotDuration: number
  location?: string
  isAvailable: boolean
}

export interface Review {
  id: number
  patientId: number
  patientName: string
  rating: number
  comment?: string
  date: string
  response?: string
  responseDate?: string
}

// ========== STAFF SPECIFIC TYPES ==========

export interface Staff extends User {
  role: Exclude<UserRole, 'admin' | 'patient' | 'doctor'>
  staffId: string
  employeeId: string
  position: string
  shift: 'morning' | 'afternoon' | 'night' | 'rotating'
  hireDate: string
  employmentType: 'full-time' | 'part-time' | 'contract' | 'intern'
  salary?: number
  bankInfo?: BankInfo
  emergencyContact: EmergencyContact
  supervisor?: number
  department: string
}

export interface BankInfo {
  accountName: string
  accountNumber: string
  bankName: string
  branchCode?: string
  taxId?: string
}

// ========== ADMIN SPECIFIC TYPES ==========

export interface Admin extends User {
  role: 'admin'
  permissions: string[]
  systemRoles?: string[]
  lastAudit?: string
  accessLevel: 'full' | 'restricted' | 'audit-only'
}

// ========== PERMISSION TYPES ==========

export interface Permission {
  id: number
  name: string
  description: string
  resource: string
  action: 'create' | 'read' | 'update' | 'delete' | 'manage'
  conditions?: Record<string, any>
}

export interface Role {
  id: number
  name: UserRole
  displayName: string
  description: string
  permissions: string[]
  inherits?: UserRole[]
  createdAt: string
  updatedAt?: string
}

// ========== USER FILTERS ==========

export interface UserFilters {
  role?: UserRole[]
  status?: UserStatus[]
  department?: string[]
  search?: string
  tags?: string[]
  createdDateRange?: {
    start: string
    end: string
  }
  lastActiveRange?: {
    start: string
    end: string
  }
  hasPendingActions?: boolean
}

export interface UserSortOptions {
  field: keyof User
  direction: 'asc' | 'desc'
}

// ========== USER STATISTICS ==========

export interface UserStatistics {
  total: number
  byRole: Record<UserRole, number>
  byStatus: Record<UserStatus, number>
  byDepartment: Record<string, number>
  activeToday: number
  activeThisWeek: number
  newThisMonth: number
  averageLoginRate: number
  topActiveUsers: Array<{ id: number; name: string; lastActive: string }>
}

// ========== REQUEST/RESPONSE TYPES ==========

export interface CreateUserRequest {
  name: string
  email: string
  password: string
  role: UserRole
  department?: string
  phone?: string
  avatar?: string
  preferences?: Partial<UserPreferences>
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  phone?: string
  avatar?: string
  department?: string
  specialization?: string
  qualifications?: string[]
  preferences?: Partial<UserPreferences>
  notifications?: Partial<NotificationSettings>
  privacy?: Partial<PrivacySettings>
  status?: UserStatus
}

export interface UserResponse {
  success: boolean
  data?: User
  error?: string
  message?: string
}

export interface UsersListResponse {
  success: boolean
  data: User[]
  total: number
  page: number
  limit: number
  filters?: UserFilters
  error?: string
}

// ========== BULK OPERATIONS ==========

export interface BulkUserOperation {
  userIds: number[]
  action: 'activate' | 'deactivate' | 'suspend' | 'delete' | 'role_change'
  value?: any
  reason?: string
}

export interface BulkOperationResult {
  success: boolean
  successfulIds: number[]
  failedIds: number[]
  errors?: Record<number, string>
}

// ========== ACTIVITY TYPES ==========

export interface UserActivity {
  id: number
  userId: number
  action: string
  resource: string
  resourceId?: number
  details?: string
  ipAddress?: string
  userAgent?: string
  timestamp: string
}

// ========== ENUMS FOR CONSTANTS ==========

export const UserRoleEnum = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  STAFF: 'staff',
  RECEPTIONIST: 'receptionist',
  TECHNICIAN: 'technician',
  PHARMACIST: 'pharmacist',
  PATIENT: 'patient',
  GUEST: 'guest'
} as const

export const UserStatusEnum = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
  PENDING: 'pending',
  OFFLINE: 'offline',
  ONLINE: 'online',
  AWAY: 'away'
} as const

export const UserGenderEnum = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
  PREFER_NOT_TO_SAY: 'prefer-not-to-say'
} as const

export const UserBloodGroupEnum = {
  A_POS: 'A+',
  A_NEG: 'A-',
  B_POS: 'B+',
  B_NEG: 'B-',
  AB_POS: 'AB+',
  AB_NEG: 'AB-',
  O_POS: 'O+',
  O_NEG: 'O-'
} as const

// ========== FACTORY FUNCTIONS ==========

export function createEmptyUser(): Omit<User, 'id' | 'createdAt'> {
  return {
    name: '',
    email: '',
    role: 'staff',
    status: 'pending',
    emailVerified: false,
    phoneVerified: false,
    twoFactorEnabled: false,
    preferences: {
      language: 'en',
      theme: 'system',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12h',
      firstDayOfWeek: 'sunday'
    },
    notifications: {
      email: true,
      sms: false,
      push: true,
      inApp: true,
      appointmentReminders: true,
      prescriptionUpdates: true,
      labResults: true,
      billingAlerts: true,
      systemUpdates: true,
      digestFrequency: 'never'
    },
    privacy: {
      profileVisibility: 'private',
      showEmail: false,
      showPhone: false,
      showOnlineStatus: true,
      allowDataSharing: false,
      allowAnalytics: true
    }
  }
}

export function createEmptyPatient(): Omit<Patient, 'id' | 'createdAt'> {
  return {
    ...createEmptyUser(),
    role: 'patient',
    patientId: '',
    emailVerified: false,
    phoneVerified: false,
    twoFactorEnabled: false
  }
}

export function createEmptyDoctor(): Omit<Doctor, 'id' | 'createdAt'> {
  return {
    ...createEmptyUser(),
    role: 'doctor',
    doctorId: '',
    specialization: '',
    qualifications: [],
    experience: 0,
    licenseNumber: '',
    emailVerified: false,
    phoneVerified: false,
    twoFactorEnabled: false
  }
}

// ========== TYPE GUARDS ==========

export function isUser(obj: any): obj is User {
  return obj && typeof obj === 'object' && 'id' in obj && 'email' in obj && 'role' in obj
}

export function isPatient(obj: any): obj is Patient {
  return isUser(obj) && obj.role === 'patient' && 'patientId' in obj
}

export function isDoctor(obj: any): obj is Doctor {
  return isUser(obj) && obj.role === 'doctor' && 'doctorId' in obj && 'specialization' in obj
}

export function isStaff(obj: any): obj is Staff {
  return isUser(obj) && obj.role !== 'patient' && obj.role !== 'doctor' && obj.role !== 'admin' && 'staffId' in obj
}

export function isAdmin(obj: any): obj is Admin {
  return isUser(obj) && obj.role === 'admin'
}

export function isValidUserRole(role: any): role is UserRole {
  return Object.values(UserRoleEnum).includes(role)
}

export function isValidUserStatus(status: any): status is UserStatus {
  return Object.values(UserStatusEnum).includes(status)
}

// ========== HELPER FUNCTIONS ==========

export function getUserRoleDisplayName(role: UserRole): string {
  const displayNames: Record<UserRole, string> = {
    admin: 'Administrator',
    doctor: 'Doctor',
    nurse: 'Nurse',
    staff: 'Staff',
    receptionist: 'Receptionist',
    technician: 'Technician',
    pharmacist: 'Pharmacist',
    patient: 'Patient',
    guest: 'Guest'
  }
  return displayNames[role] || role
}

export function getUserStatusColor(status: UserStatus): string {
  const colors: Record<UserStatus, string> = {
    active: '#4ecdc4',
    inactive: '#999',
    suspended: '#ff6b6b',
    pending: '#feca57',
    offline: '#ccc',
    online: '#4ecdc4',
    away: '#feca57'
  }
  return colors[status]
}

export function getUserInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// ========== DEFAULT EXPORT ==========

export default {
  UserRoleEnum,
  UserStatusEnum,
  UserGenderEnum,
  UserBloodGroupEnum,
  createEmptyUser,
  createEmptyPatient,
  createEmptyDoctor,
  isUser,
  isPatient,
  isDoctor,
  isStaff,
  isAdmin,
  isValidUserRole,
  isValidUserStatus,
  getUserRoleDisplayName,
  getUserStatusColor,
  getUserInitials
}