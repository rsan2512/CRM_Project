export interface User {
  id: number;
  username: string;
  fullName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  id: number;
  username: string;
  fullName: string;
  role: string;
  success: boolean;
  message: string;
}

export interface LeadType {
  id?: number;
  typeName: string;
  description?: string;
  createdDate?: string;
  leadCount?: number;
}

export interface CustomerLead {
  id?: number;
  customerName: string;
  mobile: string;
  alternateNumber?: string;
  email?: string;
  leadTypeId: number;
  leadTypeName?: string;
  city?: string;
  address?: string;
  requirement?: string;
  leadSource?: string;
  assignedExecutive?: string;
  discussionDetails?: string;
  visitDate?: string | null;
  nextFollowupDate?: string | null;
  status: string;
  priority: string;
  createdDate?: string;
}

export interface FollowUp {
  id?: number;
  customerLeadId: number;
  customerName?: string;
  mobile?: string;
  followupDate: string;
  remarks?: string;
  status?: string;
  nextFollowupDate?: string | null;
  createdDate?: string;
}

export interface Note {
  id?: number;
  customerLeadId: number;
  customerName?: string;
  content: string;
  createdDate?: string;
}

export interface DashboardStats {
  totalLeads: number;
  todaysFollowups: number;
  pendingFollowups: number;
  hotCustomers: number;
  closedWon: number;
  closedLost: number;
  newLeadsThisMonth: number;
  overdueFollowups: number;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export const LEAD_STATUSES = [
  'New', 'Contacted', 'Interested', 'Follow Up', 'Visit Scheduled',
  'Negotiation', 'Closed Won', 'Closed Lost', 'Not Interested'
];

export const LEAD_PRIORITIES = ['Hot', 'Warm', 'Cold', 'Not a Customer'];
