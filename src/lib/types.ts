export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
};

export type CollectionRequest = {
  id: string;
  userId: string;
  type: 'waste' | 'recycling';
  materials?: ('plastic' | 'paper' | 'glass' | 'metal' | 'other')[];
  urgency?: 'standard' | 'overflowing' | 'bulk';
  quantity?: 'small' | 'medium' | 'large';
  location: { lat: number; lng: number };
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  requestedAt: Date;
  lastCollectionDate?: Date;
  scheduledFor?: Date;
};

export type IncidentReport = {
  id: string;
  userId: string;
  type: 'overflow' | 'illegal-dumping' | 'damaged-bin' | 'overflowing-bin' | 'abandoned-waste' | 'other';
  description: string;
  location: { lat: number; lng: number };
  imageUrl?: string;
  status: 'unresolved' | 'resolved';
  reportedAt: Date;
};

export type Feedback = {
  id: string;
  userId: string;
  message: string;
  rating: number; // 1-5
  submittedAt: Date;
  sentiment?: 'positive' | 'negative' | 'neutral';
  sentimentConfidence?: number;
};

export type CollectionHistory = {
  id: string;
  type: 'waste' | 'recycling';
  date: Date;
  status: 'completed' | 'missed';
  notes?: string;
};

export type Notification = {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: Date;
};

export type Truck = {
  id: string;
  location: { lat: number; lng: number };
  status: 'active' | 'inactive' | 'en-route';
};
