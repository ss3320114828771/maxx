// lib/permissions.ts - FIXED ERROR-FREE VERSION
'use client'

// ========== TYPES ==========

export type Role = 'admin' | 'doctor' | 'nurse' | 'staff' | 'patient' | 'receptionist' | 'technician' | 'pharmacist'

export type Permission =
  // Patient permissions
  | 'patient:view'
  | 'patient:create'
  | 'patient:edit'
  | 'patient:delete'
  | 'patient:view_own'
  | 'patient:edit_own'
  
  // Appointment permissions
  | 'appointment:view'
  | 'appointment:create'
  | 'appointment:edit'
  | 'appointment:delete'
  | 'appointment:view_own'
  | 'appointment:schedule'
  | 'appointment:cancel'
  | 'appointment:confirm'
  
  // Medical records permissions
  | 'record:view'
  | 'record:create'
  | 'record:edit'
  | 'record:delete'
  | 'record:view_own'
  | 'record:prescribe'
  
  // Doctor permissions
  | 'doctor:view'
  | 'doctor:schedule'
  | 'doctor:assign'
  
  // Staff permissions
  | 'staff:view'
  | 'staff:create'
  | 'staff:edit'
  | 'staff:delete'
  
  // Department permissions
  | 'department:view'
  | 'department:edit'
  | 'department:manage'
  
  // Inventory permissions
  | 'inventory:view'
  | 'inventory:create'
  | 'inventory:edit'
  | 'inventory:delete'
  | 'inventory:order'
  
  // Billing permissions
  | 'billing:view'
  | 'billing:create'
  | 'billing:edit'
  | 'billing:delete'
  | 'billing:process'
  
  // Report permissions
  | 'report:view'
  | 'report:create'
  | 'report:export'
  
  // System permissions
  | 'system:settings'
  | 'system:logs'
  | 'system:backup'
  | 'system:audit'
  
  // Dashboard permissions
  | 'dashboard:view'
  | 'dashboard:edit'
  
  // Special permissions
  | '*:*' // Super admin - all permissions

export interface PermissionCheck {
  granted: boolean
  reason?: string
  requiredPermissions?: Permission[]
}

export interface RoleDefinition {
  name: Role
  displayName: string
  description: string
  permissions: Permission[]
  inherits?: Role[]
}

// ========== ROLE DEFINITIONS ==========

export const roles: Record<Role, RoleDefinition> = {
  admin: {
    name: 'admin',
    displayName: 'Administrator',
    description: 'Full system access with all permissions',
    permissions: ['*:*']
  },
  
  doctor: {
    name: 'doctor',
    displayName: 'Doctor',
    description: 'Medical staff with patient care permissions',
    permissions: [
      'patient:view',
      'patient:edit',
      'appointment:view',
      'appointment:create',
      'appointment:edit',
      'appointment:cancel',
      'appointment:confirm',
      'record:view',
      'record:create',
      'record:edit',
      'record:prescribe',
      'doctor:view',
      'department:view',
      'dashboard:view',
      'report:view'
    ]
  },
  
  nurse: {
    name: 'nurse',
    displayName: 'Nurse',
    description: 'Nursing staff with patient care assistance',
    permissions: [
      'patient:view',
      'patient:edit_own',
      'appointment:view',
      'appointment:schedule',
      'record:view',
      'record:create',
      'doctor:view',
      'department:view',
      'dashboard:view',
      'inventory:view'
    ]
  },
  
  staff: {
    name: 'staff',
    displayName: 'General Staff',
    description: 'Administrative staff with basic permissions',
    permissions: [
      'patient:view',
      'patient:create',
      'appointment:view',
      'appointment:create',
      'appointment:schedule',
      'doctor:view',
      'department:view',
      'dashboard:view'
    ]
  },
  
  receptionist: {
    name: 'receptionist',
    displayName: 'Receptionist',
    description: 'Front desk staff for patient management',
    permissions: [
      'patient:view',
      'patient:create',
      'patient:edit',
      'appointment:view',
      'appointment:create',
      'appointment:schedule',
      'appointment:cancel',
      'doctor:view',
      'department:view',
      'dashboard:view',
      'billing:view'
    ]
  },
  
  technician: {
    name: 'technician',
    displayName: 'Lab Technician',
    description: 'Laboratory and diagnostic staff',
    permissions: [
      'patient:view',
      'record:view',
      'record:create',
      'record:edit',
      'inventory:view',
      'inventory:edit',
      'department:view',
      'dashboard:view'
    ]
  },
  
  pharmacist: {
    name: 'pharmacist',
    displayName: 'Pharmacist',
    description: 'Pharmacy staff for medication management',
    permissions: [
      'patient:view',
      'record:view',
      'record:prescribe',
      'inventory:view',
      'inventory:edit',
      'inventory:order',
      'department:view',
      'dashboard:view'
    ]
  },
  
  patient: {
    name: 'patient',
    displayName: 'Patient',
    description: 'Patients with limited access to own data',
    permissions: [
      'patient:view_own',
      'patient:edit_own',
      'appointment:view_own',
      'appointment:schedule',
      'appointment:cancel',
      'record:view_own',
      'dashboard:view'
    ]
  }
}

// ========== PERMISSION HIERARCHY ==========

export const permissionHierarchy: Record<string, string[]> = {
  'patient:*': ['patient:view', 'patient:create', 'patient:edit', 'patient:delete'],
  'appointment:*': ['appointment:view', 'appointment:create', 'appointment:edit', 'appointment:delete'],
  'record:*': ['record:view', 'record:create', 'record:edit', 'record:delete'],
  'inventory:*': ['inventory:view', 'inventory:create', 'inventory:edit', 'inventory:delete']
}

// ========== PERMISSION CHECKS ==========

export class PermissionManager {
  private userRoles: Role[] = []
  private userPermissions: Set<Permission> = new Set()
  private userId?: number

  constructor(userId?: number, roles: Role[] = []) {
    this.userId = userId
    this.setRoles(roles)
  }

  setRoles(roles: Role[]): void {
    this.userRoles = roles
    this.userPermissions.clear()
    
    // Collect all permissions from roles - FIXED: use imported roles, not parameter
    roles.forEach(role => {
      const roleDef = rolesMap[role]  // Changed from roles[role] to rolesMap[role]
      if (roleDef) {
        roleDef.permissions.forEach(perm => this.userPermissions.add(perm as Permission))
      }
    })
  }

  addRole(role: Role): void {
    if (!this.userRoles.includes(role)) {
      this.userRoles.push(role)
      const roleDef = rolesMap[role]  // Changed from roles[role] to rolesMap[role]
      if (roleDef) {
        roleDef.permissions.forEach(perm => this.userPermissions.add(perm as Permission))
      }
    }
  }

  removeRole(role: Role): void {
    this.userRoles = this.userRoles.filter(r => r !== role)
    // Rebuild permissions
    this.userPermissions.clear()
    this.userRoles.forEach(r => {
      const roleDef = rolesMap[r]  // Changed from roles[r] to rolesMap[r]
      if (roleDef) {
        roleDef.permissions.forEach(perm => this.userPermissions.add(perm as Permission))
      }
    })
  }

  hasPermission(permission: Permission): PermissionCheck {
    // Super admin check
    if (this.userPermissions.has('*:*')) {
      return { granted: true }
    }

    // Direct permission check
    if (this.userPermissions.has(permission)) {
      return { granted: true }
    }

    // Check wildcard permissions
    const [resource, action] = permission.split(':')
    const wildcardPermission = `${resource}:*` as Permission
    
    if (this.userPermissions.has(wildcardPermission)) {
      return { granted: true }
    }

    // Check hierarchy
    const expandedPermissions = this.expandPermission(permission)
    for (const expanded of expandedPermissions) {
      if (this.userPermissions.has(expanded as Permission)) {
        return { granted: true }
      }
    }

    return {
      granted: false,
      reason: `Missing permission: ${permission}`,
      requiredPermissions: [permission]
    }
  }

  hasAnyPermission(permissions: Permission[]): PermissionCheck {
    for (const permission of permissions) {
      const check = this.hasPermission(permission)
      if (check.granted) {
        return { granted: true }
      }
    }

    return {
      granted: false,
      reason: 'None of the required permissions granted',
      requiredPermissions: permissions
    }
  }

  hasAllPermissions(permissions: Permission[]): PermissionCheck {
    const missing: Permission[] = []

    for (const permission of permissions) {
      if (!this.hasPermission(permission).granted) {
        missing.push(permission)
      }
    }

    if (missing.length === 0) {
      return { granted: true }
    }

    return {
      granted: false,
      reason: `Missing permissions: ${missing.join(', ')}`,
      requiredPermissions: missing
    }
  }

  canAccessResource(resource: string, action: string, resourceOwnerId?: number): PermissionCheck {
    // Check if user owns the resource
    if (resourceOwnerId && this.userId === resourceOwnerId) {
      const ownPermission = `${resource}:${action}_own` as Permission
      const check = this.hasPermission(ownPermission)
      if (check.granted) {
        return { granted: true }
      }
    }

    // Check general permission
    return this.hasPermission(`${resource}:${action}` as Permission)
  }

  private expandPermission(permission: Permission): string[] {
    const expanded: string[] = [permission]
    const [resource, action] = permission.split(':')

    // Add wildcard combinations
    if (action !== '*') {
      expanded.push(`${resource}:*`)
    }

    // Add from hierarchy
    for (const [pattern, children] of Object.entries(permissionHierarchy)) {
      if (this.matchesPattern(permission, pattern)) {
        expanded.push(...children)
      }
    }

    return expanded
  }

  private matchesPattern(permission: Permission, pattern: string): boolean {
    const [pResource, pAction] = permission.split(':')
    const [patResource, patAction] = pattern.split(':')

    if (patResource !== '*' && patResource !== pResource) return false
    if (patAction !== '*' && patAction !== pAction) return false

    return true
  }

  getPermissions(): Permission[] {
    return Array.from(this.userPermissions)
  }

  getRoles(): Role[] {
    return [...this.userRoles]
  }
}

// ========== PERMISSION GUARDS ==========

export function requirePermission(permission: Permission) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value

    descriptor.value = function (...args: any[]) {
      const permissionManager = (this as any).permissionManager
      
      if (!permissionManager) {
        throw new Error('PermissionManager not available')
      }

      const check = permissionManager.hasPermission(permission)
      
      if (!check.granted) {
        throw new Error(`Access denied: ${check.reason}`)
      }

      return originalMethod.apply(this, args)
    }

    return descriptor
  }
}

// ========== UTILITY FUNCTIONS ==========

export function getRoleDisplayName(role: Role): string {
  return rolesMap[role]?.displayName || role
}

export function getRoleDescription(role: Role): string {
  return rolesMap[role]?.description || ''
}

export function getPermissionsByRole(role: Role): Permission[] {
  return rolesMap[role]?.permissions || []
}

export function getAllRoles(): Role[] {
  return Object.keys(rolesMap) as Role[]
}

export function getAllPermissions(): Permission[] {
  const allPermissions = new Set<Permission>()
  
  Object.values(rolesMap).forEach(role => {
    role.permissions.forEach(perm => allPermissions.add(perm))
  })

  return Array.from(allPermissions)
}

export function compareRoles(role1: Role, role2: Role): number {
  const hierarchy: Record<Role, number> = {
    admin: 100,
    doctor: 80,
    nurse: 70,
    technician: 60,
    pharmacist: 60,
    receptionist: 50,
    staff: 40,
    patient: 10
  }

  return (hierarchy[role2] || 0) - (hierarchy[role1] || 0)
}

export function getInheritedPermissions(role: Role): Permission[] {
  const roleDef = rolesMap[role]
  if (!roleDef) return []

  const inherited = new Set<Permission>()
  
  if (roleDef.inherits) {
    roleDef.inherits.forEach(inheritedRole => {
      getPermissionsByRole(inheritedRole).forEach(perm => inherited.add(perm))
    })
  }

  return Array.from(inherited)
}

// ========== PERMISSION CONSTANTS ==========

export const Permissions = {
  // Patient permissions
  PATIENT_VIEW: 'patient:view' as Permission,
  PATIENT_CREATE: 'patient:create' as Permission,
  PATIENT_EDIT: 'patient:edit' as Permission,
  PATIENT_DELETE: 'patient:delete' as Permission,
  PATIENT_VIEW_OWN: 'patient:view_own' as Permission,
  PATIENT_EDIT_OWN: 'patient:edit_own' as Permission,

  // Appointment permissions
  APPOINTMENT_VIEW: 'appointment:view' as Permission,
  APPOINTMENT_CREATE: 'appointment:create' as Permission,
  APPOINTMENT_EDIT: 'appointment:edit' as Permission,
  APPOINTMENT_DELETE: 'appointment:delete' as Permission,
  APPOINTMENT_VIEW_OWN: 'appointment:view_own' as Permission,
  APPOINTMENT_SCHEDULE: 'appointment:schedule' as Permission,
  APPOINTMENT_CANCEL: 'appointment:cancel' as Permission,
  APPOINTMENT_CONFIRM: 'appointment:confirm' as Permission,

  // Medical record permissions
  RECORD_VIEW: 'record:view' as Permission,
  RECORD_CREATE: 'record:create' as Permission,
  RECORD_EDIT: 'record:edit' as Permission,
  RECORD_DELETE: 'record:delete' as Permission,
  RECORD_VIEW_OWN: 'record:view_own' as Permission,
  RECORD_PRESCRIBE: 'record:prescribe' as Permission,

  // Dashboard permissions
  DASHBOARD_VIEW: 'dashboard:view' as Permission,
  DASHBOARD_EDIT: 'dashboard:edit' as Permission,

  // Super admin
  SUPER_ADMIN: '*:*' as Permission
} as const

// Alias for roles to avoid naming conflict - FIXED: renamed to rolesMap
const rolesMap = roles

// ========== FACTORY FUNCTION ==========

export function createPermissionManager(userId?: number, roles: Role[] = []): PermissionManager {
  return new PermissionManager(userId, roles)
}

export default {
  roles: rolesMap,
  Permissions,
  PermissionManager,
  createPermissionManager,
  getRoleDisplayName,
  getRoleDescription,
  getPermissionsByRole,
  getAllRoles,
  getAllPermissions,
  compareRoles,
  requirePermission
}