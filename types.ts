
export enum TrackingStatus {
  Pending = "Pending",
  InTransit = "In Transit",
  OutForDelivery = "Out for Delivery",
  Delivered = "Delivered",
  Exception = "Exception",
}

export interface TrackingEvent {
  date: string;
  time: string;
  location: string;
  status: string;
}

export interface SenderReceiverInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface Shipment {
  id: string;
  status: TrackingStatus;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  history: TrackingEvent[];
  weight: string;
  dimensions: string;
  
  // New fields
  remark?: string;
  description: string;
  sender: SenderReceiverInfo;
  receiver: SenderReceiverInfo;
  registrationDate: string;
}