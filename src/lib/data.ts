
import type { User, CollectionRequest, IncidentReport, Feedback, CollectionHistory, Notification, Truck } from './types';

// Mock data for a single user. In a real app, this would be fetched from an authentication service.
export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  phone: '123-456-7890',
  address: '123 Green Way, Eco City, 12345',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

// Mock data for collection requests.
// Dates are hardcoded as ISO strings to prevent hydration errors between server and client rendering.
export const mockCollectionRequests: CollectionRequest[] = [
  {
    id: 'req-1',
    userId: 'user-1',
    type: 'waste',
    urgency: 'overflowing',
    status: 'completed',
    requestedAt: '2024-07-20T10:00:00Z',
    lastCollectionDate: '2024-07-21T09:00:00Z',
    scheduledFor: '2024-07-21T08:00:00Z',
  },
  {
    id: 'req-2',
    userId: 'user-1',
    type: 'recycling',
    materials: ['plastic', 'glass'],
    quantity: 'medium',
    status: 'pending',
    requestedAt: '2024-07-28T14:30:00Z',
    scheduledFor: '2024-08-01T08:00:00Z',
  },
  {
    id: 'req-3',
    userId: 'user-1',
    type: 'waste',
    urgency: 'standard',
    status: 'in-progress',
    requestedAt: '2024-07-29T11:00:00Z',
    scheduledFor: '2024-08-02T08:00:00Z',
  },
];

// Mock data for incident reports.
export const mockIncidentReports: IncidentReport[] = [
  {
    id: 'inc-1',
    userId: 'user-1',
    type: 'overflowing-bin',
    description: 'Main street bin is overflowing.',
    location: { lat: 34.055, lng: -118.245 },
    status: 'unresolved',
    reportedAt: '2024-07-27T18:00:00Z',
    imageUrl: 'https://picsum.photos/seed/overflow/400/300'
  },
  {
    id: 'inc-2',
    userId: 'user-1',
    type: 'damaged-bin',
    description: 'The lid on my recycling bin is broken.',
    location: { lat: 34.0522, lng: -118.2437 },
    status: 'resolved',
    reportedAt: '2024-07-15T09:00:00Z',
    imageUrl: 'https://picsum.photos/seed/damaged/400/300'
  },
];

// Mock data for user feedback.
export const mockFeedback: Feedback[] = [
  {
    id: 'fb-1',
    userId: 'user-1',
    message: 'The new recycling program is fantastic! Very easy to use.',
    rating: 5,
    submittedAt: '2024-07-25T11:00:00Z',
    sentiment: 'positive',
    sentimentConfidence: 0.98,
  },
  {
    id: 'fb-2',
    userId: 'user-1',
    message: 'The collection was missed on my street last week.',
    rating: 2,
    submittedAt: '2024-07-22T08:30:00Z',
    sentiment: 'negative',
    sentimentConfidence: 0.95,
  },
];

// Mock data for historical collection records.
export const mockCollectionHistory: CollectionHistory[] = [
  { id: 'hist-1', type: 'waste', date: '2024-07-21T09:00:00Z', status: 'completed' },
  { id: 'hist-2', type: 'recycling', date: '2024-07-18T09:00:00Z', status: 'completed' },
  { id: 'hist-3', type: 'waste', date: '2024-07-14T09:00:00Z', status: 'missed', notes: 'Road closure' },
  { id: 'hist-4', type: 'recycling', date: '2024-07-11T09:00:00Z', status: 'completed' },
  { id: 'hist-5', type: 'waste', date: '2024-07-07T09:00:00Z', status: 'completed' },
];

// Mock data for user notifications.
export const mockNotifications: Notification[] = [
  { id: 'notif-1', userId: 'user-1', message: 'Your bin emptying request is scheduled for Aug 1.', read: false, createdAt: '2024-07-29T10:00:00Z' },
  { id: 'notif-2', userId: 'user-1', message: 'Collection services will be delayed on Labor Day.', read: false, createdAt: '2024-07-28T10:00:00Z' },
  { id: 'notif-3', userId: 'user-1', message: 'Your feedback has been received. Thank you!', read: true, createdAt: '2024-07-26T10:00:00Z' },
];

// Mock data for a single collection truck, used for the tracking page.
export const mockTruck: Truck = {
  id: 'truck-1',
  location: { lat: 34.053, lng: -118.244 },
  status: 'active'
};
