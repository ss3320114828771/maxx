// types/project.ts - FIXED ERROR-FREE VERSION

// ========== PROJECT CORE TYPES ==========

export type ProjectStatus = 'active' | 'pending' | 'completed' | 'on-hold' | 'cancelled'
export type ProjectPriority = 'low' | 'medium' | 'high' | 'urgent'
export type ProjectCategory = 'development' | 'research' | 'infrastructure' | 'training' | 'compliance' | 'patient-care'

export interface Project {
  id: number
  name: string
  description: string
  status: ProjectStatus
  priority: ProjectPriority
  category: ProjectCategory
  progress: number
  startDate: string
  endDate?: string
  budget?: number
  spent?: number
  department: string
  lead: string
  team: ProjectTeamMember[]
  tasks?: ProjectTask[]
  milestones?: ProjectMilestone[]
  risks?: ProjectRisk[]
  documents?: ProjectDocument[]
  tags?: string[]
  createdAt: string
  updatedAt?: string
  createdBy: number
  metadata?: Record<string, any>
}

// ========== TEAM TYPES ==========

export interface ProjectTeamMember {
  id: number
  name: string
  role: string
  email: string
  avatar?: string
  department: string
  hoursAllocated?: number
  hoursWorked?: number
  joinedAt: string
  permissions: string[]
}

export interface ProjectRole {
  id: number
  name: string
  description: string
  permissions: string[]
  color?: string
}

// ========== TASK TYPES ==========

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface ProjectTask {
  id: number
  projectId: number
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assignee?: number
  assigneeName?: string
  dueDate?: string
  estimatedHours?: number
  actualHours?: number
  dependencies?: number[]
  attachments?: TaskAttachment[]
  comments?: TaskComment[]
  tags?: string[]
  createdAt: string
  updatedAt?: string
  completedAt?: string
  createdBy: number
}

export interface TaskAttachment {
  id: number
  fileName: string
  fileSize: number
  fileType: string
  url: string
  uploadedBy: number
  uploadedAt: string
}

export interface TaskComment {
  id: number
  taskId: number
  userId: number
  userName: string
  userAvatar?: string
  content: string
  attachments?: string[]
  mentions?: number[]
  createdAt: string
  updatedAt?: string
}

// ========== MILESTONE TYPES ==========

export interface ProjectMilestone {
  id: number
  projectId: number
  title: string
  description?: string
  dueDate: string
  completedDate?: string
  status: 'pending' | 'in-progress' | 'completed'
  tasks?: number[]
  deliverables?: string[]
  dependsOn?: number[]
  createdAt: string
  createdBy: number
}

// ========== RISK TYPES ==========

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type RiskStatus = 'identified' | 'analyzing' | 'mitigating' | 'monitoring' | 'resolved'

export interface ProjectRisk {
  id: number
  projectId: number
  title: string
  description: string
  level: RiskLevel
  probability: number // 0-100
  impact: number // 0-100
  status: RiskStatus
  category: string
  owner: number
  mitigationPlan?: string
  contingencyPlan?: string
  triggers?: string[]
  createdAt: string
  updatedAt?: string
  resolvedAt?: string
}

// ========== DOCUMENT TYPES ==========

export interface ProjectDocument {
  id: number
  projectId: number
  name: string
  description?: string
  type: 'requirement' | 'design' | 'technical' | 'user-manual' | 'report' | 'other'
  format: string
  size: number
  url: string
  version: string
  uploadedBy: number
  uploadedAt: string
  updatedAt?: string
  approved?: boolean
  approvedBy?: number
  approvedAt?: string
}

// ========== TIMELINE TYPES ==========

export interface TimelineEvent {
  id: number
  projectId: number
  type: 'task' | 'milestone' | 'risk' | 'document' | 'status-change'
  title: string
  description?: string
  date: string
  userId: number
  userName: string
  metadata?: Record<string, any>
}

// ========== BUDGET TYPES ==========

export interface BudgetItem {
  id: number
  projectId: number
  category: string
  description: string
  planned: number
  actual: number
  variance: number
  date: string
  notes?: string
}

export interface BudgetSummary {
  totalPlanned: number
  totalActual: number
  totalVariance: number
  items: BudgetItem[]
}

// ========== REPORT TYPES ==========

export interface ProjectReport {
  id: number
  projectId: number
  type: 'status' | 'progress' | 'financial' | 'risk' | 'completion'
  title: string
  summary: string
  details: string
  metrics: ProjectMetrics
  recommendations?: string[]
  generatedBy: number
  generatedAt: string
  format: 'pdf' | 'excel' | 'html'
  url: string
}

export interface ProjectMetrics {
  progress: number
  tasksCompleted: number
  tasksTotal: number
  milestonesCompleted: number
  milestonesTotal: number
  risksActive: number
  risksResolved: number
  budgetUtilization: number
  timelineVariance: number
  teamProductivity?: number
  qualityScore?: number
}

// ========== FILTER TYPES ==========

export interface ProjectFilters {
  status?: ProjectStatus[]
  priority?: ProjectPriority[]
  category?: ProjectCategory[]
  department?: string[]
  lead?: number[]
  dateRange?: {
    start: string
    end: string
  }
  budgetRange?: {
    min: number
    max: number
  }
  search?: string
  tags?: string[]
}

export interface ProjectSortOptions {
  field: keyof Project
  direction: 'asc' | 'desc'
}

// ========== STATISTICS TYPES ==========

export interface ProjectStatistics {
  total: number
  byStatus: Record<ProjectStatus, number>
  byPriority: Record<ProjectPriority, number>
  byCategory: Record<ProjectCategory, number>
  byDepartment: Record<string, number>
  averageProgress: number
  totalBudget: number
  totalSpent: number
  activeTasks: number
  completedTasks: number
  upcomingMilestones: number
  criticalRisks: number
  timeline: {
    onTrack: number
    atRisk: number
    delayed: number
  }
}

// ========== REQUEST/RESPONSE TYPES ==========

export interface CreateProjectRequest {
  name: string
  description: string
  priority: ProjectPriority
  category: ProjectCategory
  department: string
  lead: string
  startDate: string
  endDate?: string
  budget?: number
  team?: Omit<ProjectTeamMember, 'id' | 'joinedAt'>[]
  tags?: string[]
}

export interface UpdateProjectRequest {
  name?: string
  description?: string
  status?: ProjectStatus
  priority?: ProjectPriority
  category?: ProjectCategory
  progress?: number
  endDate?: string
  budget?: number
  spent?: number
  department?: string
  lead?: string
  tags?: string[]
}

export interface ProjectResponse {
  success: boolean
  data?: Project
  error?: string
  message?: string
}

export interface ProjectsListResponse {
  success: boolean
  data: Project[]
  total: number
  page: number
  limit: number
  error?: string
}

// ========== HELPER TYPES ==========

export interface ProjectTemplate {
  id: number
  name: string
  description: string
  category: ProjectCategory
  defaultTasks: Omit<ProjectTask, 'id' | 'projectId' | 'createdAt'>[]
  defaultMilestones: Omit<ProjectMilestone, 'id' | 'projectId' | 'createdAt'>[]
  defaultRisks?: Omit<ProjectRisk, 'id' | 'projectId' | 'createdAt'>[]
  estimatedDuration: number
  estimatedBudget: number
  department: string
  tags: string[]
}

export interface ProjectExportData {
  project: Project
  tasks: ProjectTask[]
  milestones: ProjectMilestone[]
  risks: ProjectRisk[]
  timeline: TimelineEvent[]
  budget: BudgetSummary
}

// ========== ENUMS FOR CONSTANTS ==========

export const ProjectStatusEnum = {
  ACTIVE: 'active',
  PENDING: 'pending',
  COMPLETED: 'completed',
  ON_HOLD: 'on-hold',
  CANCELLED: 'cancelled'
} as const

export const ProjectPriorityEnum = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const

export const ProjectCategoryEnum = {
  DEVELOPMENT: 'development',
  RESEARCH: 'research',
  INFRASTRUCTURE: 'infrastructure',
  TRAINING: 'training',
  COMPLIANCE: 'compliance',
  PATIENT_CARE: 'patient-care'
} as const

export const TaskStatusEnum = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  REVIEW: 'review',
  DONE: 'done'
} as const

export const TaskPriorityEnum = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const

export const RiskLevelEnum = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
} as const

// ========== FACTORY FUNCTIONS ==========

export function createEmptyProject(): Omit<Project, 'id' | 'createdAt'> {
  return {
    name: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    category: 'development',
    progress: 0,
    startDate: new Date().toISOString().split('T')[0],
    department: '',
    lead: '',
    team: [],
    tasks: [],
    milestones: [],
    risks: [],
    documents: [],
    tags: [],
    createdBy: 0
  }
}

// FIXED: Removed 'createdAt' from Omit and from return object
export function createEmptyTask(): Omit<ProjectTask, 'id' | 'createdAt' | 'createdBy'> {
  return {
    projectId: 0,
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium'
  }
}

// ========== TYPE GUARDS ==========

export function isProject(obj: any): obj is Project {
  return obj && typeof obj === 'object' && 'id' in obj && 'name' in obj && 'status' in obj
}

export function isValidProjectStatus(status: any): status is ProjectStatus {
  return Object.values(ProjectStatusEnum).includes(status)
}

export function isValidProjectPriority(priority: any): priority is ProjectPriority {
  return Object.values(ProjectPriorityEnum).includes(priority)
}

// ========== DEFAULT EXPORT ==========

export default {
  ProjectStatusEnum,
  ProjectPriorityEnum,
  ProjectCategoryEnum,
  TaskStatusEnum,
  TaskPriorityEnum,
  RiskLevelEnum,
  createEmptyProject,
  createEmptyTask,
  isProject,
  isValidProjectStatus,
  isValidProjectPriority
}