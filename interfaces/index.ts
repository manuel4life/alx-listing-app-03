export interface ButtonProps {
  label: string;
  onClick: () => void;
}

export interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
}

export interface Address {
  state: string;
  city: string;
  country: string;
}

export interface Offers {
  bed: string;
  shower: string;
  occupants: string;
}

export interface PropertyProps {
  name: string;
  address: Address;
  category: string[];
  rating: number;
  offers: Offers;
  image: string;
  discount: string;
  price: number;
}

export interface BookingDetails {
  propertyName: string;
  propertyImage: string;
  reviewScore: number;
  reviewCount: number;
  startDate: string;
  endDate: string;
  totalNights: number;
  pricePerNight: number;
  bookingFee: number;
  taxes: number;
  freeCancellationDate: string;
  checkInDate: string;
}


export interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

export interface BookingFormProps {
  onSubmit: (data: BookingDetails) => void;
  initialValues?: BookingDetails;
}


export interface CancellationPolicyProps {
  policyText: string;
  refundPercentage: number;
  cancellationDeadline: string;
  freeCancellationDate: string;
  checkInDate: string;
}