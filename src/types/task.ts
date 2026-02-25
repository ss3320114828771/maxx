// types/task.ts

// ========== TASK CORE TYPES ==========

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done' | 'blocked' | 'cancelled'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent' | 'critical'
export type TaskType = 'bug' | 'feature' | 'improvement' | 'documentation' | 'research' | 'testing' | 'meeting'
export type TaskSize = 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl'

export interface Task {
  id: number
  title: string
  description?: string
  type: TaskType
  status: TaskStatus
  priority: TaskPriority
  size?: TaskSize
  
  // Relationships
  projectId: number
  parentId?: number
  relatedTasks?: number[]
  dependencies?: number[]
  blockedBy?: number[]
  
  // Assignment
  assigneeId?: number
  assigneeName?: string
  reviewerId?: number
  reviewerName?: string
  watchers?: number[]
  
  // Timeline
  createdAt: string
  updatedAt?: string
  startedAt?: string
  completedAt?: string
  dueDate?: string
  estimatedHours?: number
  actualHours?: number
  timeRemaining?: number
  
  // Tracking
  createdBy: number
  completedBy?: number
  lastUpdatedBy?: number
  
  // Metadata
  tags?: string[]
  labels?: TaskLabel[]
  customFields?: Record<string, any>
  metadata?: Record<string, any>
}

// ========== TASK LABELS ==========

export interface TaskLabel {
  id: number
  name: string
  color: string
  description?: string
  projectId?: number
  createdAt: string
}

// ========== TASK COMMENTS ==========

export interface TaskComment {
  id: number
  taskId: number
  userId: number
  userName: string
  userAvatar?: string
  content: string
  attachments?: TaskAttachment[]
  mentions?: number[]
  edited: boolean
  editedAt?: string
  createdAt: string
  updatedAt?: string
  parentId?: number // For threaded comments
  reactions?: TaskReaction[]
}

export interface TaskReaction {
  id: number
  commentId: number
  userId: number
  emoji: string
  createdAt: string
}

// ========== TASK ATTACHMENTS ==========

export interface TaskAttachment {
  id: number
  taskId: number
  fileName: string
  fileSize: number
  fileType: string
  fileUrl: string
  thumbnailUrl?: string
  uploadedBy: number
  uploadedAt: string
  description?: string
}

// ========== TASK HISTORY ==========

export type TaskHistoryAction = 
  | 'created'
  | 'updated'
  | 'status_changed'
  | 'priority_changed'
  | 'assignee_changed'
  | 'due_date_changed'
  | 'comment_added'
  | 'attachment_added'
  | 'attachment_removed'
  | 'label_added'
  | 'label_removed'
  | 'time_logged'

export interface TaskHistory {
  id: number
  taskId: number
  action: TaskHistoryAction
  userId: number
  userName: string
  oldValue?: any
  newValue?: any
  description?: string
  createdAt: string
}

// ========== TIME TRACKING ==========

export interface TimeLog {
  id: number
  taskId: number
  userId: number
  userName: string
  date: string
  hours: number
  description?: string
  billable: boolean
  createdAt: string
}

export interface TimeSummary {
  totalEstimated: number
  totalLogged: number
  totalRemaining: number
  billableHours: number
  nonBillableHours: number
  byUser: Record<number, number>
  byDate: Record<string, number>
}

// ========== SUBTASK TYPES ==========

export interface SubTask {
  id: number
  taskId: number
  title: string
  completed: boolean
  assigneeId?: number
  dueDate?: string
  order: number
  createdAt: string
  completedAt?: string
}

// ========== CHECKLIST TYPES ==========

export interface Checklist {
  id: number
  taskId: number
  title: string
  items: ChecklistItem[]
  createdAt: string
  createdBy: number
}

export interface ChecklistItem {
  id: number
  checklistId: number
  text: string
  completed: boolean
  assigneeId?: number
  dueDate?: string
  order: number
  completedAt?: string
  completedBy?: number
}

// ========== DEPENDENCY TYPES ==========

export interface TaskDependency {
  id: number
  taskId: number
  dependsOnId: number
  type: 'blocks' | 'blocked_by' | 'relates_to' | 'duplicates' | 'parent_of' | 'child_of'
  createdAt: string
  createdBy: number
}

// ========== TASK FILTERS ==========

export interface TaskFilters {
  status?: TaskStatus[]
  priority?: TaskPriority[]
  type?: TaskType[]
  assigneeId?: number[]
  projectId?: number[]
  labelIds?: number[]
  tags?: string[]
  dueDateRange?: {
    start: string
    end: string
  }
  createdDateRange?: {
    start: string
    end: string
  }
  completedDateRange?: {
    start: string
    end: string
  }
  search?: string
  hasAttachments?: boolean
  hasComments?: boolean
  isOverdue?: boolean
  isBlocked?: boolean
}

export interface TaskSortOptions {
  field: keyof Task
  direction: 'asc' | 'desc'
}

// ========== TASK STATISTICS ==========

export interface TaskStatistics {
  total: number
  byStatus: Record<TaskStatus, number>
  byPriority: Record<TaskPriority, number>
  byType: Record<TaskType, number>
  byAssignee: Record<number, number>
  completed: number
  pending: number
  overdue: number
  blocked: number
  averageCompletionTime: number // in hours
  averageTimePerPriority: Record<TaskPriority, number>
  completionRate: number // percentage
  createdToday: number
  createdThisWeek: number
  createdThisMonth: number
}

// ========== REQUEST/RESPONSE TYPES ==========

export interface CreateTaskRequest {
  title: string
  description?: string
  type: TaskType
  priority: TaskPriority
  projectId: number
  parentId?: number
  assigneeId?: number
  reviewerId?: number
  dueDate?: string
  estimatedHours?: number
  tags?: string[]
  labels?: number[]
}

export interface UpdateTaskRequest {
  title?: string
  description?: string
  type?: TaskType
  status?: TaskStatus
  priority?: TaskPriority
  assigneeId?: number
  reviewerId?: number
  dueDate?: string
  estimatedHours?: number
  actualHours?: number
  tags?: string[]
  labels?: number[]
}

export interface TaskResponse {
  success: boolean
  data?: Task
  error?: string
  message?: string
}

export interface TasksListResponse {
  success: boolean
  data: Task[]
  total: number
  page: number
  limit: number
  filters?: TaskFilters
  error?: string
}

// ========== BULK OPERATIONS ==========

export interface BulkTaskOperation {
  taskIds: number[]
  action: 'delete' | 'archive' | 'status_change' | 'priority_change' | 'assignee_change'
  value?: any
}

export interface BulkOperationResult {
  success: boolean
  successfulIds: number[]
  failedIds: number[]
  errors?: Record<number, string>
}

// ========== TASK TEMPLATE ==========

export interface TaskTemplate {
  id: number
  name: string
  description: string
  type: TaskType
  priority: TaskPriority
  defaultTitle?: string
  defaultDescription?: string
  defaultTags?: string[]
  defaultLabels?: number[]
  subtasks?: Omit<SubTask, 'id' | 'taskId' | 'createdAt'>[]
  checklist?: Omit<ChecklistItem, 'id' | 'checklistId'>[]
  estimatedHours?: number
  projectId?: number
  createdAt: string
  createdBy: number
}

// ========== TASK BOARD TYPES ==========

export interface TaskBoardColumn {
  id: string
  title: string
  status: TaskStatus[]
  color: string
  limit?: number
  taskIds: number[]
}

export interface TaskBoard {
  id: number
  projectId: number
  name: string
  description?: string
  columns: TaskBoardColumn[]
  createdAt: string
  updatedAt?: string
  createdBy: number
}

// ========== TASK RELATIONSHIP TYPES ==========

export interface TaskRelationship {
  id: number
  sourceId: number
  targetId: number
  type: 'blocks' | 'blocked_by' | 'relates_to' | 'duplicates' | 'parent_of' | 'child_of'
  createdAt: string
}

// ========== TASK REMINDER TYPES ==========

export interface TaskReminder {
  id: number
  taskId: number
  userId: number
  type: 'due_date' | 'follow_up' | 'custom'
  reminderDate: string
  message?: string
  sent: boolean
  sentAt?: string
  createdAt: string
}

// ========== TASK WATCHER TYPES ==========

export interface TaskWatcher {
  id: number
  taskId: number
  userId: number
  userName: string
  userEmail: string
  createdAt: string
}

// ========== ENUMS FOR CONSTANTS ==========

export const TaskStatusEnum = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  REVIEW: 'review',
  DONE: 'done',
  BLOCKED: 'blocked',
  CANCELLED: 'cancelled'
} as const

export const TaskPriorityEnum = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
  CRITICAL: 'critical'
} as const

export const TaskTypeEnum = {
  BUG: 'bug',
  FEATURE: 'feature',
  IMPROVEMENT: 'improvement',
  DOCUMENTATION: 'documentation',
  RESEARCH: 'research',
  TESTING: 'testing',
  MEETING: 'meeting'
} as const

export const TaskSizeEnum = {
  XS: 'xs',
  S: 's',
  M: 'm',
  L: 'l',
  XL: 'xl',
  XXL: 'xxl'
} as const

export const TaskHistoryActionEnum = {
  CREATED: 'created',
  UPDATED: 'updated',
  STATUS_CHANGED: 'status_changed',
  PRIORITY_CHANGED: 'priority_changed',
  ASSIGNEE_CHANGED: 'assignee_changed',
  DUE_DATE_CHANGED: 'due_date_changed',
  COMMENT_ADDED: 'comment_added',
  ATTACHMENT_ADDED: 'attachment_added',
  ATTACHMENT_REMOVED: 'attachment_removed',
  LABEL_ADDED: 'label_added',
  LABEL_REMOVED: 'label_removed',
  TIME_LOGGED: 'time_logged'
} as const

// ========== FACTORY FUNCTIONS ==========

export function createEmptyTask(): Omit<Task, 'id' | 'createdAt' | 'createdBy'> {
  return {
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    priority: 'medium',
    projectId: 0
  }
}

export function createEmptyComment(): Omit<TaskComment, 'id' | 'createdAt' | 'edited'> {
  return {
    taskId: 0,
    userId: 0,
    userName: '',
    content: '',
    attachments: [],
    mentions: []
  }
}

export function createEmptySubTask(): Omit<SubTask, 'id' | 'createdAt'> {
  return {
    taskId: 0,
    title: '',
    completed: false,
    order: 0
  }
}

// ========== TYPE GUARDS ==========

export function isTask(obj: any): obj is Task {
  return obj && typeof obj === 'object' && 'id' in obj && 'title' in obj && 'status' in obj
}

export function isValidTaskStatus(status: any): status is TaskStatus {
  return Object.values(TaskStatusEnum).includes(status)
}

export function isValidTaskPriority(priority: any): priority is TaskPriority {
  return Object.values(TaskPriorityEnum).includes(priority)
}

export function isValidTaskType(type: any): type is TaskType {
  return Object.values(TaskTypeEnum).includes(type)
}

// ========== HELPER FUNCTIONS ==========

export function getTaskStatusColor(status: TaskStatus): string {
  const colors: Record<TaskStatus, string> = {
    'todo': '#ff6b6b',
    'in-progress': '#feca57',
    'review': '#667eea',
    'done': '#4ecdc4',
    'blocked': '#ff9f43',
    'cancelled': '#999'
  }
  return colors[status]
}

export function getTaskPriorityColor(priority: TaskPriority): string {
  const colors: Record<TaskPriority, string> = {
    'low': '#4ecdc4',
    'medium': '#feca57',
    'high': '#ff9f43',
    'urgent': '#ff6b6b',
    'critical': '#ff4d4d'
  }
  return colors[priority]
}

export function getTaskPriorityIcon(priority: TaskPriority): string {
  const icons: Record<TaskPriority, string> = {
    'low': '⬇️',
    'medium': '➡️',
    'high': '⬆️',
    'urgent': '🔥',
    'critical': '⚡'
  }
  return icons[priority]
}

// ========== DEFAULT EXPORT ==========

export default {
  TaskStatusEnum,
  TaskPriorityEnum,
  TaskTypeEnum,
  TaskSizeEnum,
  TaskHistoryActionEnum,
  createEmptyTask,
  createEmptyComment,
  createEmptySubTask,
  isTask,
  isValidTaskStatus,
  isValidTaskPriority,
  isValidTaskType,
  getTaskStatusColor,
  getTaskPriorityColor,
  getTaskPriorityIcon
}