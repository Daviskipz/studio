
/**
 * @file This file contains all the core data type definitions for the application.
 * These types are used across various components and mock data sources.
 */

/**
 * Defines the shape of a User object.
 */
export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl: string;
};

/**
 * Defines the shape of a Collection Request object.
 * This is a versatile type that handles both 'waste' and 'recycling' requests.
 */
export type CollectionRequest = {
  id: string;
  userId: string;
  type: 'waste' | 'recycling';
  
  // Fields specific to recycling requests
  materials?: ('plastic' | 'paper' | 'glass' | 'metal' | 'other')[];
  quantity?: 'small' | 'medium' | 'large';

  // Fields specific to waste requests
  urgency?: 'standard' | 'overflowing' | 'bulk';
  binLocation?: string;

  // Common fields for all request types
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  requestedAt: string; // Using ISO string to prevent hydration errors
  lastCollectionDate?: string; // Using ISO string
  scheduledFor?: string; // Using ISO string
  specialInstructions?: string;
};

/**
 * Defines the shape of an Incident Report object.
 */
export type IncidentReport = {
  id: string;
  userId: string;
  type: 'overflowing-bin' | 'illegal-dumping' | 'damaged-bin' | 'abandoned-waste' | 'other';
  description: string;
  location: { lat: number; lng: number };
  imageUrl?: string;
  status: 'unresolved' | 'resolved';
  reportedAt: string; // Using ISO string to prevent hydration errors
  severity?: 'low' | 'medium' | 'high';
  landmark?: string;
};

/**
 * Defines the shape of a Feedback object.
 */
export type Feedback = {
  id: string;
  userId: string;
  message: string;
  rating: number; // 1-5
  submittedAt: string; // Using ISO string
  sentiment?: 'positive' | 'negative' | 'neutral';
  sentimentConfidence?: number;
};

/**
 * Defines the shape of a Collection History item.
 */
export type CollectionHistory = {
  id: string;
  type: 'waste' | 'recycling';
  date: string; // Using ISO string
  status: 'completed' | 'missed';
  notes?: string;
};

/**
 * Defines the shape of a Notification object.
 */
export type Notification = {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string; // Using ISO string
};

/**
 * Defines the shape of a Truck object for live tracking.
 */
export type Truck = {
  id:string;
  location: { lat: number; lng: number };
  status: 'active' | 'inactive' | 'en-route';
};

    