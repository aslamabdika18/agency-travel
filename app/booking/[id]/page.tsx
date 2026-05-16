import { BookingPage } from "@/features/booking/booking-page";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BookingRoute({ params }: Props) {
  const { id } = await params;
  return <BookingPage tripId={id} />;
}
