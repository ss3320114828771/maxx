// lib/db.ts
'use client'

// ========== TYPES ==========

export interface Patient {
  id: number
  name: string
  email: string
  phone: string
  dob: string
  gender: 'male' | 'female' | 'other'
  bloodGroup?: string
  address: string
  emergencyContact: string
  emergencyPhone: string
  insuranceId?: string
  insuranceProvider?: string
  medicalHistory?: string[]
  allergies?: string[]
  createdAt: string
  updatedAt?: string
}

export interface Doctor {
  id: number
  name: string
  email: string
  phone: string
  specialization: string
  department: string
  qualifications: string[]
  experience: number
  availability: {
    monday?: string[]
    tuesday?: string[]
    wednesday?: string[]
    thursday?: string[]
    friday?: string[]
    saturday?: string[]
    sunday?: string[]
  }
  rating?: number
  createdAt: string
}

export interface Appointment {
  id: number
  patientId: number
  doctorId: number
  date: string
  time: string
  duration: number
  type: 'checkup' | 'followup' | 'emergency' | 'surgery' | 'consultation'
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show'
  notes?: string
  prescription?: string
  createdAt: string
  updatedAt?: string
}

export interface MedicalRecord {
  id: number
  patientId: number
  doctorId: number
  date: string
  diagnosis: string
  treatment: string
  prescription?: string
  notes?: string
  attachments?: string[]
  followUpDate?: string
  createdAt: string
}

export interface Department {
  id: number
  name: string
  head: string
  location: string
  phone: string
  beds: number
  availableBeds: number
  createdAt: string
}

export interface Staff {
  id: number
  name: string
  email: string
  phone: string
  role: 'doctor' | 'nurse' | 'admin' | 'receptionist' | 'technician'
  department: string
  shift: 'morning' | 'afternoon' | 'night'
  joinDate: string
  salary?: number
  createdAt: string
}

export interface Inventory {
  id: number
  name: string
  category: string
  quantity: number
  unit: string
  minLevel: number
  maxLevel: number
  supplier?: string
  expiryDate?: string
  cost?: number
  createdAt: string
  updatedAt?: string
}

// ========== MOCK DATA ==========

// Patients
const patients: Patient[] = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1234567890',
    dob: '1985-05-15',
    gender: 'male',
    bloodGroup: 'O+',
    address: '123 Main St, City',
    emergencyContact: 'Jane Smith',
    emergencyPhone: '+1987654321',
    insuranceId: 'INS001',
    insuranceProvider: 'HealthCare Inc',
    medicalHistory: ['Hypertension', 'Diabetes'],
    allergies: ['Penicillin'],
    createdAt: '2024-01-15'
  },
  {
    id: 2,
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1234567891',
    dob: '1990-08-22',
    gender: 'female',
    bloodGroup: 'A+',
    address: '456 Oak Ave, City',
    emergencyContact: 'Mike Davis',
    emergencyPhone: '+1987654322',
    insuranceId: 'INS002',
    insuranceProvider: 'MediCare',
    medicalHistory: ['Asthma'],
    allergies: ['Sulfa'],
    createdAt: '2024-02-20'
  },
  {
    id: 3,
    name: 'Robert Wilson',
    email: 'robert.wilson@email.com',
    phone: '+1234567892',
    dob: '1978-11-30',
    gender: 'male',
    bloodGroup: 'B-',
    address: '789 Pine Rd, City',
    emergencyContact: 'Sarah Wilson',
    emergencyPhone: '+1987654323',
    insuranceId: 'INS003',
    insuranceProvider: 'BlueCross',
    medicalHistory: ['Arthritis'],
    allergies: [],
    createdAt: '2024-03-10'
  }
]

// Doctors
const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    phone: '+1234567893',
    specialization: 'Cardiology',
    department: 'Cardiology',
    qualifications: ['MD', 'FACC'],
    experience: 15,
    availability: {
      monday: ['09:00', '10:00', '11:00'],
      tuesday: ['14:00', '15:00', '16:00'],
      wednesday: ['09:00', '10:00', '11:00'],
      thursday: ['14:00', '15:00', '16:00'],
      friday: ['09:00', '10:00', '11:00']
    },
    rating: 4.8,
    createdAt: '2020-01-01'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    email: 'michael.chen@hospital.com',
    phone: '+1234567894',
    specialization: 'Neurology',
    department: 'Neurology',
    qualifications: ['MD', 'PhD', 'FAAN'],
    experience: 12,
    availability: {
      monday: ['10:00', '11:00', '12:00'],
      wednesday: ['10:00', '11:00', '12:00'],
      friday: ['10:00', '11:00', '12:00']
    },
    rating: 4.9,
    createdAt: '2021-03-15'
  },
  {
    id: 3,
    name: 'Dr. Emily Williams',
    email: 'emily.williams@hospital.com',
    phone: '+1234567895',
    specialization: 'Pediatrics',
    department: 'Pediatrics',
    qualifications: ['MD', 'FAAP'],
    experience: 10,
    availability: {
      tuesday: ['09:00', '10:00', '11:00', '14:00'],
      thursday: ['09:00', '10:00', '11:00', '14:00'],
      saturday: ['10:00', '11:00']
    },
    rating: 4.7,
    createdAt: '2022-06-01'
  }
]

// Appointments
const appointments: Appointment[] = [
  {
    id: 1,
    patientId: 1,
    doctorId: 1,
    date: '2024-04-15',
    time: '09:00',
    duration: 30,
    type: 'checkup',
    status: 'scheduled',
    notes: 'Regular checkup',
    createdAt: '2024-04-01'
  },
  {
    id: 2,
    patientId: 2,
    doctorId: 2,
    date: '2024-04-15',
    time: '10:30',
    duration: 45,
    type: 'consultation',
    status: 'confirmed',
    notes: 'Neurology consultation',
    createdAt: '2024-04-02'
  },
  {
    id: 3,
    patientId: 3,
    doctorId: 3,
    date: '2024-04-15',
    time: '14:00',
    duration: 30,
    type: 'followup',
    status: 'scheduled',
    notes: 'Follow-up appointment',
    createdAt: '2024-04-03'
  }
]

// Departments
const departments: Department[] = [
  {
    id: 1,
    name: 'Cardiology',
    head: 'Dr. Sarah Johnson',
    location: 'Floor 3, East Wing',
    phone: '+1234567896',
    beds: 30,
    availableBeds: 5,
    createdAt: '2020-01-01'
  },
  {
    id: 2,
    name: 'Neurology',
    head: 'Dr. Michael Chen',
    location: 'Floor 4, West Wing',
    phone: '+1234567897',
    beds: 25,
    availableBeds: 3,
    createdAt: '2020-01-01'
  },
  {
    id: 3,
    name: 'Pediatrics',
    head: 'Dr. Emily Williams',
    location: 'Floor 2, North Wing',
    phone: '+1234567898',
    beds: 20,
    availableBeds: 4,
    createdAt: '2020-01-01'
  },
  {
    id: 4,
    name: 'Emergency',
    head: 'Dr. James Wilson',
    location: 'Ground Floor',
    phone: '+1234567899',
    beds: 15,
    availableBeds: 0,
    createdAt: '2020-01-01'
  }
]

// Staff
const staff: Staff[] = [
  {
    id: 1,
    name: 'Nurse Emily Brown',
    email: 'emily.brown@hospital.com',
    phone: '+1234567800',
    role: 'nurse',
    department: 'Cardiology',
    shift: 'morning',
    joinDate: '2021-05-10',
    createdAt: '2021-05-10'
  },
  {
    id: 2,
    name: 'Receptionist Mike Smith',
    email: 'mike.smith@hospital.com',
    phone: '+1234567801',
    role: 'receptionist',
    department: 'Front Desk',
    shift: 'morning',
    joinDate: '2022-08-15',
    createdAt: '2022-08-15'
  }
]

// Inventory
const inventory: Inventory[] = [
  {
    id: 1,
    name: 'Syringes',
    category: 'Supplies',
    quantity: 500,
    unit: 'pieces',
    minLevel: 100,
    maxLevel: 1000,
    supplier: 'MedSupply Co',
    cost: 0.5,
    createdAt: '2024-01-01'
  },
  {
    id: 2,
    name: 'Bandages',
    category: 'Supplies',
    quantity: 200,
    unit: 'boxes',
    minLevel: 50,
    maxLevel: 500,
    supplier: 'HealthCare Supplies',
    expiryDate: '2025-12-31',
    cost: 5.99,
    createdAt: '2024-02-01'
  }
]

// ========== DATABASE CLASS ==========

class Database {
  private patients: Patient[] = [...patients]
  private doctors: Doctor[] = [...doctors]
  private appointments: Appointment[] = [...appointments]
  private departments: Department[] = [...departments]
  private staff: Staff[] = [...staff]
  private inventory: Inventory[] = [...inventory]
  private medicalRecords: MedicalRecord[] = []

  // ===== PATIENTS =====
  
  async getPatients(): Promise<Patient[]> {
    await this.delay()
    return [...this.patients]
  }

  async getPatient(id: number): Promise<Patient | undefined> {
    await this.delay()
    return this.patients.find(p => p.id === id)
  }

  async searchPatients(query: string): Promise<Patient[]> {
    await this.delay()
    const lowerQuery = query.toLowerCase()
    return this.patients.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.email.toLowerCase().includes(lowerQuery) ||
      p.phone.includes(query)
    )
  }

  async addPatient(patient: Omit<Patient, 'id' | 'createdAt'>): Promise<Patient> {
    await this.delay()
    const newPatient: Patient = {
      ...patient,
      id: this.getNextId(this.patients),
      createdAt: new Date().toISOString().split('T')[0]
    }
    this.patients.push(newPatient)
    await this.saveToStorage('patients', this.patients)
    return newPatient
  }

  async updatePatient(id: number, updates: Partial<Patient>): Promise<Patient | undefined> {
    await this.delay()
    const index = this.patients.findIndex(p => p.id === id)
    if (index === -1) return undefined
    
    this.patients[index] = {
      ...this.patients[index],
      ...updates,
      updatedAt: new Date().toISOString().split('T')[0]
    }
    await this.saveToStorage('patients', this.patients)
    return this.patients[index]
  }

  async deletePatient(id: number): Promise<boolean> {
    await this.delay()
    const initialLength = this.patients.length
    this.patients = this.patients.filter(p => p.id !== id)
    await this.saveToStorage('patients', this.patients)
    return this.patients.length !== initialLength
  }

  // ===== DOCTORS =====

  async getDoctors(): Promise<Doctor[]> {
    await this.delay()
    return [...this.doctors]
  }

  async getDoctor(id: number): Promise<Doctor | undefined> {
    await this.delay()
    return this.doctors.find(d => d.id === id)
  }

  async getDoctorsByDepartment(department: string): Promise<Doctor[]> {
    await this.delay()
    return this.doctors.filter(d => d.department === department)
  }

  async addDoctor(doctor: Omit<Doctor, 'id' | 'createdAt'>): Promise<Doctor> {
    await this.delay()
    const newDoctor: Doctor = {
      ...doctor,
      id: this.getNextId(this.doctors),
      createdAt: new Date().toISOString().split('T')[0]
    }
    this.doctors.push(newDoctor)
    await this.saveToStorage('doctors', this.doctors)
    return newDoctor
  }

  // ===== APPOINTMENTS =====

  async getAppointments(): Promise<Appointment[]> {
    await this.delay()
    return [...this.appointments]
  }

  async getAppointment(id: number): Promise<Appointment | undefined> {
    await this.delay()
    return this.appointments.find(a => a.id === id)
  }

  async getAppointmentsByPatient(patientId: number): Promise<Appointment[]> {
    await this.delay()
    return this.appointments.filter(a => a.patientId === patientId)
  }

  async getAppointmentsByDoctor(doctorId: number): Promise<Appointment[]> {
    await this.delay()
    return this.appointments.filter(a => a.doctorId === doctorId)
  }

  async getAppointmentsByDate(date: string): Promise<Appointment[]> {
    await this.delay()
    return this.appointments.filter(a => a.date === date)
  }

  async addAppointment(appointment: Omit<Appointment, 'id' | 'createdAt'>): Promise<Appointment> {
    await this.delay()
    
    // Check for conflicts
    const conflicting = this.appointments.find(a => 
      a.doctorId === appointment.doctorId &&
      a.date === appointment.date &&
      a.time === appointment.time &&
      a.status !== 'cancelled'
    )

    if (conflicting) {
      throw new Error('Time slot already booked')
    }

    const newAppointment: Appointment = {
      ...appointment,
      id: this.getNextId(this.appointments),
      createdAt: new Date().toISOString().split('T')[0]
    }
    this.appointments.push(newAppointment)
    await this.saveToStorage('appointments', this.appointments)
    return newAppointment
  }

  async updateAppointmentStatus(id: number, status: Appointment['status']): Promise<Appointment | undefined> {
    await this.delay()
    const index = this.appointments.findIndex(a => a.id === id)
    if (index === -1) return undefined
    
    this.appointments[index] = {
      ...this.appointments[index],
      status,
      updatedAt: new Date().toISOString().split('T')[0]
    }
    await this.saveToStorage('appointments', this.appointments)
    return this.appointments[index]
  }

  // ===== DEPARTMENTS =====

  async getDepartments(): Promise<Department[]> {
    await this.delay()
    return [...this.departments]
  }

  async getDepartment(id: number): Promise<Department | undefined> {
    await this.delay()
    return this.departments.find(d => d.id === id)
  }

  async updateDepartmentBeds(id: number, availableBeds: number): Promise<Department | undefined> {
    await this.delay()
    const index = this.departments.findIndex(d => d.id === id)
    if (index === -1) return undefined
    
    this.departments[index].availableBeds = availableBeds
    await this.saveToStorage('departments', this.departments)
    return this.departments[index]
  }

  // ===== MEDICAL RECORDS =====

  async getMedicalRecords(patientId: number): Promise<MedicalRecord[]> {
    await this.delay()
    return this.medicalRecords.filter(r => r.patientId === patientId)
  }

  async addMedicalRecord(record: Omit<MedicalRecord, 'id' | 'createdAt'>): Promise<MedicalRecord> {
    await this.delay()
    const newRecord: MedicalRecord = {
      ...record,
      id: this.getNextId(this.medicalRecords),
      createdAt: new Date().toISOString().split('T')[0]
    }
    this.medicalRecords.push(newRecord)
    await this.saveToStorage('medicalRecords', this.medicalRecords)
    return newRecord
  }

  // ===== STAFF =====

  async getStaff(): Promise<Staff[]> {
    await this.delay()
    return [...this.staff]
  }

  async getStaffByDepartment(department: string): Promise<Staff[]> {
    await this.delay()
    return this.staff.filter(s => s.department === department)
  }

  // ===== INVENTORY =====

  async getInventory(): Promise<Inventory[]> {
    await this.delay()
    return [...this.inventory]
  }

  async getLowStockItems(): Promise<Inventory[]> {
    await this.delay()
    return this.inventory.filter(i => i.quantity <= i.minLevel)
  }

  async updateInventoryQuantity(id: number, quantity: number): Promise<Inventory | undefined> {
    await this.delay()
    const index = this.inventory.findIndex(i => i.id === id)
    if (index === -1) return undefined
    
    this.inventory[index].quantity = quantity
    this.inventory[index].updatedAt = new Date().toISOString().split('T')[0]
    await this.saveToStorage('inventory', this.inventory)
    return this.inventory[index]
  }

  // ===== STATISTICS =====

  async getDashboardStats() {
    await this.delay()
    return {
      totalPatients: this.patients.length,
      totalDoctors: this.doctors.length,
      totalAppointments: this.appointments.length,
      todayAppointments: this.appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length,
      availableBeds: this.departments.reduce((sum, d) => sum + d.availableBeds, 0),
      totalBeds: this.departments.reduce((sum, d) => sum + d.beds, 0),
      occupancyRate: ((this.departments.reduce((sum, d) => sum + (d.beds - d.availableBeds), 0) / 
                      this.departments.reduce((sum, d) => sum + d.beds, 0)) * 100).toFixed(1)
    }
  }

  // ===== HELPER METHODS =====

  private getNextId<T extends { id: number }>(items: T[]): number {
    return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
  }

  private async delay(ms: number = 100): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  private async saveToStorage(key: string, data: any): Promise<void> {
    try {
      localStorage.setItem(`db_${key}`, JSON.stringify(data))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }

  private loadFromStorage<T>(key: string, defaultValue: T[]): T[] {
    try {
      const stored = localStorage.getItem(`db_${key}`)
      return stored ? JSON.parse(stored) : defaultValue
    } catch {
      return defaultValue
    }
  }

  // Reset database to initial state
  async resetDatabase(): Promise<void> {
    this.patients = [...patients]
    this.doctors = [...doctors]
    this.appointments = [...appointments]
    this.departments = [...departments]
    this.staff = [...staff]
    this.inventory = [...inventory]
    this.medicalRecords = []
    
    // Clear localStorage
    localStorage.removeItem('db_patients')
    localStorage.removeItem('db_doctors')
    localStorage.removeItem('db_appointments')
    localStorage.removeItem('db_departments')
    localStorage.removeItem('db_staff')
    localStorage.removeItem('db_inventory')
    localStorage.removeItem('db_medicalRecords')
  }
}

// Export singleton instance
export const db = new Database()

// ========== HELPER FUNCTIONS ==========

export async function initializeDatabase(): Promise<void> {
  console.log('Database initialized with mock data')
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function formatTime(time: string): string {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function calculateAge(dob: string): number {
  const birthDate = new Date(dob)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}

export default db