export type Hostel = {
  _id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  amenities: string[];
  availableBeds: number;
  description?: string;
  photos?: string[];
  mapsLink?: string;
  lat?: number;
  lng?: number;
  // decrypted on GET /hostels/:id
  ownerName?: string;
  ownerEmail?: string;
  ownerPhone?: string;
  address?: string;
};

export const BASE = import.meta.env.VITE_API_BASE || '/api';

export async function getHostels(params: Record<string, any> = {}): Promise<Hostel[]> {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    if (Array.isArray(v)) v.forEach((val) => qs.append(k, String(val)));
    else qs.set(k, String(v));
  });
  const res = await fetch(`${BASE}/hostels${qs.toString() ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error('Failed to fetch hostels');
  return res.json();
}

export async function createCheckoutSession(payload: {
  amount: number; // in smallest currency unit (paise)
  currency?: string; // default inr
  quantity?: number;
  hostelId: string;
  customer: { name: string; email: string; phone?: string };
}): Promise<{ id: string; url: string }> {
  const res = await fetch(`${BASE}/payments/create-checkout-session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let d: any = {};
    try { d = await res.json(); } catch {}
    throw new Error(d.message || 'Failed to create checkout session');
  }
  return res.json();
}

export type HostMetricsResponse = {
  metrics: {
    hostelsCount: number;
    totalBeds: number;
    totalReviews: number;
    avgRating: number;
  };
  notifications: {
    recentReviews: Review[];
    recentVisits: Array<{
      _id: string;
      hostelId: string;
      name: string;
      email: string;
      date: string;
      message?: string;
      createdAt: string;
      seen?: boolean;
    }>;
  };
  hostels: Hostel[];
};

export async function getHostMetrics(ownerEmail: string): Promise<HostMetricsResponse> {
  const qs = new URLSearchParams({ ownerEmail });
  const res = await fetch(`${BASE}/hostels/host-metrics?${qs.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch host metrics');
  return res.json();
}

export async function getMyHostMetrics(): Promise<HostMetricsResponse> {
  const token = localStorage.getItem('token') || '';
  const res = await fetch(`${BASE}/hostels/my-metrics`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to fetch my host metrics');
  return res.json();
}

export async function markVisitSeen(hostelId: string, visitId: string) {
  const token = localStorage.getItem('token') || '';
  const res = await fetch(`${BASE}/hostels/${hostelId}/visits/${visitId}/seen`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to mark visit seen');
  return res.json();
}

export async function markReviewSeen(hostelId: string, reviewId: string) {
  const token = localStorage.getItem('token') || '';
  const res = await fetch(`${BASE}/hostels/${hostelId}/reviews/${reviewId}/seen`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to mark review seen');
  return res.json();
}

export type Review = {
  _id: string;
  hostelId: string;
  name: string;
  email?: string;
  rating: number;
  comment?: string;
  createdAt: string;
  seen?: boolean;
};

export async function getReviews(hostelId: string): Promise<Review[]> {
  const res = await fetch(`${BASE}/hostels/${hostelId}/reviews`);
  if (!res.ok) throw new Error('Failed to fetch reviews');
  return res.json();
}

export async function addReview(hostelId: string, payload: { name: string; email?: string; rating: number; comment?: string; }) {
  const res = await fetch(`${BASE}/hostels/${hostelId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let d: any = {};
    try { d = await res.json(); } catch {}
    throw new Error(d.message || 'Failed to add review');
  }
  return res.json();
}

export async function addHostel(payload: any) {
  const res = await fetch(`${BASE}/hostels`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to add hostel');
  return res.json();
}

export async function getHostel(id: string): Promise<Hostel> {
  const res = await fetch(`${BASE}/hostels/${id}`);
  if (!res.ok) throw new Error('Failed to fetch hostel');
  return res.json();
}

export async function updateHostel(id: string, payload: Partial<Hostel> & Record<string, any>) {
  const res = await fetch(`${BASE}/hostels/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update hostel');
  return res.json();
}

export function toggleFavorite(id: string) {
  const key = 'favorites';
  const cur: string[] = JSON.parse(localStorage.getItem(key) || '[]');
  const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
  localStorage.setItem(key, JSON.stringify(next));
  return next;
}

export function getFavorites(): string[] {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]'); } catch { return []; }
}

export async function postVisit(hostelId: string, payload: { name: string; email: string; date: string; message?: string; }) {
  const res = await fetch(`${BASE}/hostels/${hostelId}/visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let d: any = {};
    try { d = await res.json(); } catch {}
    throw new Error(d.message || 'Failed to submit visit request');
  }
  return res.json();
}

