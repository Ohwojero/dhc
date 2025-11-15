
import { Shipment, TrackingStatus } from './types';

export const MOCK_SHIPMENTS: Record<string, Shipment> = {
  "DHC123456789": {
    id: "DHC123456789",
    status: TrackingStatus.InTransit,
    origin: "Los Angeles, CA, USA",
    destination: "New York, NY, USA",
    estimatedDelivery: "2024-08-05",
    weight: "5.2 lbs",
    dimensions: "12x8x6 in",
    registrationDate: "2024-07-31",
    description: "Urgent business documents",
    remark: "Handle with care. Do not bend.",
    sender: {
      name: "John Doe",
      address: "123 Film Blvd, Hollywood, CA 90210, USA",
      phone: "+1-213-555-0182",
      email: "john.doe@example.com"
    },
    receiver: {
      name: "Jane Smith",
      address: "456 Broadway Ave, Manhattan, NY 10012, USA",
      phone: "+1-646-555-0199",
      email: "jane.smith@example.com"
    },
    history: [
      { date: "2024-08-02", time: "09:15 AM", location: "Chicago, IL", status: "Arrived at Sort Facility" },
      { date: "2024-08-01", time: "06:30 PM", location: "Denver, CO", status: "Departed from Facility" },
      { date: "2024-07-31", time: "11:00 AM", location: "Los Angeles, CA", status: "Package picked up" },
    ],
  },
  "DHC987654321": {
    id: "DHC987654321",
    status: TrackingStatus.Delivered,
    origin: "London, UK",
    destination: "Paris, France",
    estimatedDelivery: "2024-07-28",
    weight: "2.1 kg",
    dimensions: "30x20x10 cm",
    registrationDate: "2024-07-26",
    description: "Personal gift - Books",
    sender: { name: "Emily White", address: "221B Baker Street, London", phone: "+44-20-7224-3688", email: "emily.w@example.co.uk" },
    receiver: { name: "Luc Dubois", address: "18 Rue de Dunkerque, 75010 Paris", phone: "+33-1-42-00-33-40", email: "luc.d@example.fr" },
    history: [
      { date: "2024-07-28", time: "02:45 PM", location: "Paris, France", status: "Delivered to recipient" },
      { date: "2024-07-28", time: "08:00 AM", location: "Paris, France", status: "Out for delivery" },
      { date: "2024-07-27", time: "10:20 PM", location: "Paris, France", status: "Arrived at destination facility" },
      { date: "2024-07-26", time: "05:00 AM", location: "London, UK", status: "Departed from origin country" },
    ],
  },
  "DHC555555555": {
    id: "DHC555555555",
    status: TrackingStatus.OutForDelivery,
    origin: "Tokyo, Japan",
    destination: "San Francisco, CA, USA",
    estimatedDelivery: "2024-08-03",
    weight: "10.5 lbs",
    dimensions: "24x18x12 in",
    registrationDate: "2024-07-30",
    description: "Electronics - Camera Equipment",
    sender: { name: "Ken Tanaka", address: "1-1-2 Oshiage, Sumida, Tokyo", phone: "+81-3-5809-9750", email: "ken.t@example.jp" },
    receiver: { name: "Susan Lee", address: "1 Ferry Building, San Francisco, CA 94111", phone: "+1-415-555-0111", email: "susan.l@example.com" },
    history: [
      { date: "2024-08-03", time: "07:30 AM", location: "San Francisco, CA", status: "Out for delivery" },
      { date: "2024-08-02", time: "11:50 PM", location: "San Francisco, CA", status: "Processing at destination facility" },
      { date: "2024-08-01", time: "02:00 PM", location: "Oakland, CA", status: "Customs clearance complete" },
      { date: "2024-07-30", time: "09:00 PM", location: "Tokyo, Japan", status: "Departed from origin country" },
    ]
  }
};