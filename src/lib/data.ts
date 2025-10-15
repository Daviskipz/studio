import type { User, CollectionRequest, IncidentReport, Feedback, CollectionHistory, Notification, Truck } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  phone: '123-456-7890',
  address: '123 Green Way, Eco City, 12345',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

export const mockCollectionRequests: CollectionRequest[] = [
  {
    id: 'req-1',
    userId: 'user-1',
    type: 'waste',
    urgency: 'overflowing',
    location: { lat: 34.0522, lng: -118.2437 },
    status: 'completed',
    requestedAt: new Date('2024-07-20T10:00:00Z'),
    lastCollectionDate: new Date('2024-07-21T09:00:00Z'),
    scheduledFor: new Date('2024-07-21T08:00:00Z'),
  },
  {
    id: 'req-2',
    userId: 'user-1',
    type: 'recycling',
    materials: ['plastic', 'glass'],
    quantity: 'medium',
    location: { lat: 34.0522, lng: -118.2437 },
    status: 'pending',
    requestedAt: new Date('2024-07-28T14:30:00Z'),
    scheduledFor: new Date('2024-08-01T08:00:00Z'),
  },
  {
    id: 'req-3',
    userId: 'user-1',
    type: 'waste',
    urgency: 'standard',
    location: { lat: 34.0522, lng: -118.2437 },
    status: 'in-progress',
    requestedAt: new Date(),
    scheduledFor: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
  },
];

export const mockIncidentReports: IncidentReport[] = [
  {
    id: 'inc-1',
    userId: 'user-1',
    type: 'overflow',
    description: 'Main street bin is overflowing.',
    location: { lat: 34.055, lng: -118.245 },
    status: 'unresolved',
    reportedAt: new Date('2024-07-27T18:00:00Z'),
    imageUrl: 'https://picsum.photos/seed/overflow/400/300'
  },
  {
    id: 'inc-2',
    userId: 'user-1',
    type: 'damaged-bin',
    description: 'The lid on my recycling bin is broken.',
    location: { lat: 34.0522, lng: -118.2437 },
    status: 'resolved',
    reportedAt: new Date('2024-07-15T09:00:00Z'),
    imageUrl: 'https://picsum.photos/seed/damaged/400/300'
  },
];

export const mockFeedback: Feedback[] = [
  {
    id: 'fb-1',
    userId: 'user-1',
    message: 'The new recycling program is fantastic! Very easy to use.',
    rating: 5,
    submittedAt: new Date('2024-07-25T11:00:00Z'),
    sentiment: 'positive',
    sentimentConfidence: 0.98,
  },
  {
    id: 'fb-2',
    userId: 'user-1',
    message: 'The collection was missed on my street last week.',
    rating: 2,
    submittedAt: new Date('2024-07-22T08:30:00Z'),
    sentiment: 'negative',
    sentimentConfidence: 0.95,
  },
];

export const mockCollectionHistory: CollectionHistory[] = [
  { id: 'hist-1', type: 'waste', date: new Date('2024-07-21T09:00:00Z'), status: 'completed' },
  { id: 'hist-2', type: 'recycling', date: new Date('2024-07-18T09:00:00Z'), status: 'completed' },
  { id: 'hist-3', type: 'waste', date: new Date('2024-07-14T09:00:00Z'), status: 'missed', notes: 'Road closure' },
  { id: 'hist-4', type: 'recycling', date: new Date('2024-07-11T09:00:00Z'), status: 'completed' },
  { id: 'hist-5', type: 'waste', date: new Date('2024-07-07T09:00:00Z'), status: 'completed' },
];

export const mockNotifications: Notification[] = [
  { id: 'notif-1', userId: 'user-1', message: 'Your bin emptying request is scheduled for Aug 1.', read: false, createdAt: new Date() },
  { id: 'notif-2', userId: 'user-1', message: 'Collection services will be delayed on Labor Day.', read: false, createdAt: new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000) },
  { id: 'notif-3', userId: 'user-1', message: 'Your feedback has been received. Thank you!', read: true, createdAt: new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000) },
];

export const mockTruck: Truck = {
  id: 'truck-1',
  location: { lat: 34.053, lng: -118.244 },
  status: 'active'
};
