import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";
import { BookingDetails } from "@/interfaces/index";

export default function BookingPage() {
  const bookingDetails: BookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    propertyImage: "/images/villa-arrecife.jpg",
    reviewScore: 4.92,
    reviewCount: 128,
    startDate: "24 August 2024",
    endDate: "27 August 2024",
    totalNights: 3,
    pricePerNight: 2500,
    bookingFee: 65,
    taxes: 375,
    freeCancellationDate: "22 August 2024",
    checkInDate: "24 August 2024",
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Complete Your Booking
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-semibold mb-6">Guest Information</h2>
            <BookingForm />
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <CancellationPolicy
              freeCancellationDate={bookingDetails.freeCancellationDate}
              checkInDate={bookingDetails.checkInDate}
              policyText="Free cancellation until 22 August 2024. After that, a 50% refund applies until 24 August 2024."
              refundPercentage={50}
              cancellationDeadline="24 August 2024"
            />
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <OrderSummary bookingDetails={bookingDetails} />
          </div>
        </div>
      </div>
    </div>
  );
}
