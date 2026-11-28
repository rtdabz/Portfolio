import type { InquiryTypeOption } from "@/types/portfolio";

export type AppointmentRequestStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "confirmed"
  | "cancelled";

export type MeetingMode = "online" | "face_to_face";

export type OnlinePlatform = "google_meet" | "other";

export interface AppointmentRequestDraft {
  fullName: string;
  email: string;
  contactNumber: string;
  inquiryType: InquiryTypeOption | "";
  meetingPurpose: string;
  message: string;
}

export interface AppointmentRecord {
  id: string;
  visitorName: string;
  visitorEmail: string;
  contactNumber: string;
  inquiryType: InquiryTypeOption;
  meetingPurpose: string;
  inquiryMessage: string;
  status: AppointmentRequestStatus;
  createdAt: string;
  updatedAt: string;
  actionExpiresAt: string;
  decisionAt?: string;
  scheduleTokenId: string;
  manageTokenId: string;
  consumedActionIds: string[];
  meetingMode?: MeetingMode;
  onlinePlatform?: OnlinePlatform;
  slotStart?: string;
  slotEnd?: string;
  timezone?: string;
  meetingLink?: string;
  meetingLocation?: string;
  locationConfirmed?: boolean;
  calendarEventId?: string;
  rescheduleCount?: number;
}

export interface SanitizedAppointmentSession {
  id: string;
  visitorName: string;
  visitorEmail: string;
  contactNumber: string;
  inquiryType: InquiryTypeOption;
  meetingPurpose: string;
  inquiryMessage: string;
  status: AppointmentRequestStatus;
  createdAt: string;
  actionExpiresAt: string;
  decisionAt?: string;
  meetingMode?: MeetingMode;
  onlinePlatform?: OnlinePlatform;
  slotStart?: string;
  slotEnd?: string;
  timezone?: string;
  meetingLink?: string;
  meetingLocation?: string;
  locationConfirmed?: boolean;
  hasCalendarEvent: boolean;
  rescheduleCount: number;
}

export interface AvailableTimeSlot {
  startIso: string;
  endIso: string;
  label: string;
}

export interface AvailableDateGroup {
  date: string;
  label: string;
  slots: AvailableTimeSlot[];
}

export interface AvailabilityPayload {
  configured: boolean;
  timezone: string;
  slotMinutes: number;
  days: AvailableDateGroup[];
  error?: string;
}
