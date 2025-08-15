import React from "react";
import Image from "next/image";
import { OrderSummaryProps } from "@/interfaces/index";

const OrderSummary: React.FC<OrderSummaryProps> = ({ bookingDetails }) => {
  const subtotal = bookingDetails.pricePerNight * bookingDetails.totalNights;
  const grandTotal =
    subtotal + bookingDetails.bookingFee + bookingDetails.taxes;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Order Summary</h2>

      {/* Property Info */}
      <div className="flex gap-4 mb-6">
        <Image
          src={
            bookingDetails.propertyImage ||
            "https://via.placeholder.com/300x200?text=Property"
          }
          alt={bookingDetails.propertyName}
          width={300}
          height={200}
          className="w-full sm:w-48 h-40 object-cover rounded-lg"
          style={{ borderRadius: "0.5rem", objectFit: "cover" }}
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800">
            {bookingDetails.propertyName}
          </h3>
          <div className="flex items-center mt-2">
            <span className="text-yellow-500 font-bold">
              {bookingDetails.reviewScore.toFixed(1)}
            </span>
            <span className="mx-1">•</span>
            <span className="text-gray-600">
              {bookingDetails.reviewCount} reviews
            </span>
          </div>
          <div className="mt-4">
            <p className="text-gray-700 font-medium">Stay Details</p>
            <p className="text-gray-600">
              {bookingDetails.startDate} - {bookingDetails.endDate}
            </p>
            <p className="text-gray-600">
              {bookingDetails.totalNights} night
              {bookingDetails.totalNights !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">Price Breakdown</h3>

        <div className="flex justify-between">
          <span className="text-gray-600">
            ${bookingDetails.pricePerNight} × {bookingDetails.totalNights} night
            {bookingDetails.totalNights !== 1 ? "s" : ""}
          </span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Booking Fee</span>
          <span>${bookingDetails.bookingFee.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Taxes</span>
          <span>${bookingDetails.taxes.toFixed(2)}</span>
        </div>

        <div className="border-t border-gray-200 pt-4 mt-2">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Cancellation Policy */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">
          Cancellation Policy
        </h4>
        <p className="text-sm text-gray-700">
          Free cancellation until 24 hours before check-in. After that, the
          first night is non-refundable.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
