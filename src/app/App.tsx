import { bookings as mockBookings, services as mockServices } from "../data/mock-data";
import { AdminBookings, AdminMentors } from "../features/admin";
import { AuthPage } from "../features/auth";
import { getBookings } from "../features/bookings/bookings-api";
import { BookingDetail, CreateBooking, LearningReport, MyBookings, PaymentConfirmation } from "../features/bookings";
import { MentorProfile, MentorReport, MentorRequests, MentorServices } from "../features/mentor";
import { AccountSettingsPage, BecomeMentorPage, DashboardPage, HomePage, SearchPage, ServiceDetail } from "../features/public";
import { getServices } from "../features/services/services-api";
import { useApiResource } from "../lib/use-api-resource";
import { useAppDispatch, useAppSelector } from "./hooks";
import { navigate as navigateAction, openBooking as openBookingAction, openService as openServiceAction } from "../features/ui/uiSlice";
import type { Booking, Page, Service } from "../types/domain";

export function App() {
  const dispatch = useAppDispatch();
  const { page, selectedBookingId, selectedServiceId } = useAppSelector((state) => state.ui);
  const servicesResource = useApiResource(getServices, []);
  const serviceList = servicesResource.data?.length ? servicesResource.data : mockServices;
  const bookingsResource = useApiResource(() => getBookings(serviceList), [serviceList]);
  const bookingList = bookingsResource.data?.length ? bookingsResource.data : mockBookings;
  const selectedService = serviceList.find((service) => service.id === selectedServiceId) ?? serviceList[0];
  const selectedBooking = bookingList.find((booking) => booking.id === selectedBookingId) ?? bookingList[0];

  const navigate = (next: Page) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch(navigateAction(next));
  };

  const openService = (service: Service) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch(openServiceAction(service.id));
  };

  const openBooking = (booking: Booking) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch(openBookingAction(booking.id));
  };

  return (
    <>
      {page === "home" && <HomePage navigate={navigate} openService={openService} services={serviceList} />}
      {page === "search" && <SearchPage navigate={navigate} openService={openService} services={serviceList} loading={servicesResource.loading} error={servicesResource.error} />}
      {page === "service" && <ServiceDetail service={selectedService} navigate={navigate} />}
      {page === "booking" && <CreateBooking service={selectedService} navigate={navigate} />}
      {page === "payment" && <PaymentConfirmation service={selectedService} navigate={navigate} />}
      {page === "bookings" && <MyBookings navigate={navigate} openBooking={openBooking} bookings={bookingList} loading={bookingsResource.loading} error={bookingsResource.error} />}
      {page === "bookingDetail" && <BookingDetail booking={selectedBooking} navigate={navigate} />}
      {page === "report" && <LearningReport booking={selectedBooking} navigate={navigate} />}
      {page === "login" && <AuthPage mode="login" navigate={navigate} />}
      {page === "signup" && <AuthPage mode="signup" navigate={navigate} />}
      {page === "becomeMentor" && <BecomeMentorPage navigate={navigate} />}
      {page === "dashboard" && <DashboardPage navigate={navigate} />}
      {page === "accountSettings" && <AccountSettingsPage navigate={navigate} />}
      {page === "mentorProfile" && <MentorProfile navigate={navigate} />}
      {page === "mentorServices" && <MentorServices navigate={navigate} services={serviceList} />}
      {page === "mentorRequests" && <MentorRequests navigate={navigate} bookings={bookingList} />}
      {page === "mentorReport" && <MentorReport navigate={navigate} />}
      {page === "adminMentors" && <AdminMentors navigate={navigate} />}
      {page === "adminBookings" && <AdminBookings navigate={navigate} bookings={bookingList} />}
    </>
  );
}
