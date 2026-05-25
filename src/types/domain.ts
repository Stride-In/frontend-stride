export type Page =
  | "home"
  | "search"
  | "service"
  | "booking"
  | "payment"
  | "bookings"
  | "bookingDetail"
  | "report"
  | "login"
  | "signup"
  | "becomeMentor"
  | "dashboard"
  | "accountSettings"
  | "mentorProfile"
  | "mentorServices"
  | "mentorRequests"
  | "mentorReport"
  | "adminMentors"
  | "adminBookings";

export type Service = {
  id: string;
  title: string;
  mentor: string;
  role: string;
  category: string;
  description: string;
  outcome: string;
  price: number;
  duration: string;
  rating: number;
  approved: boolean;
  skills: string[];
};

export type BookingStatus =
  | "pending_payment"
  | "paid_pending_mentor"
  | "accepted"
  | "rejected"
  | "refund_pending"
  | "refunded"
  | "report_submitted"
  | "completed"
  | "disputed";

export type Booking = {
  id: string;
  service: Service;
  status: BookingStatus;
  schedule: string;
  meetingLink?: string;
};

export type UserRole = "mentee" | "mentor" | "admin";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type Navigate = (page: Page) => void;
