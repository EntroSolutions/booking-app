import DashboardLayout from "@/app/shared/DashboardLayout";
import { requireUser } from "@/server/auth/guards";
import { prisma } from "@/server/db";
import { serverNow } from "@/server/clock";
import { isCancellationAllowed, policyFromEnv } from "@/lib/reservations/policy";
import ReservationDashboard, {
  type DashboardReservation,
} from "@/components/reservations/reservation-dashboard";
import UserProfileForm from "./user-profile-form";

/**
 * Profile page: shows account details, an inline edit form for the
 * display name, and the signed-in user's upcoming/past bookings.
 * Works for both clients and coaches — the booking list adapts to
 * the user's role (sessions they booked or sessions booked with them).
 */
export default async function ProfilePage() {
  const user = await requireUser({ callbackPath: "/dashboard/profile" });
  const now = serverNow();
  const policy = policyFromEnv();

  const isCoach = user.role === "COACH";

  const [profile, reservations] = await Promise.all([
    prisma.user.findUnique({
      where: { id: user.id },
      select: { name: true, email: true, image: true, role: true, createdAt: true },
    }),
    prisma.reservation.findMany({
      where: isCoach
        ? { coach: { userId: user.id } }
        : { clientId: user.id },
      include: {
        client: { select: { name: true } },
        coach: { include: { user: { select: { name: true } } } },
      },
      orderBy: { startsAt: "asc" },
    }),
  ]);

  const dashboardReservations: DashboardReservation[] = reservations.map((reservation) => ({
    id: reservation.id,
    startsAt: reservation.startsAt.toISOString(),
    endsAt: reservation.endsAt.toISOString(),
    status: reservation.status,
    cancelReason: reservation.cancelReason,
    counterpartName: isCoach
      ? reservation.client.name ?? "Client"
      : reservation.coach.user.name ?? "Your coach",
    canCancel:
      ["PENDING", "CONFIRMED"].includes(reservation.status) &&
      isCancellationAllowed(reservation.startsAt, now, policy.cancellationCutoffMinutes),
  }));

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold">Your profile</h1>

      <section className="mt-6 rounded border bg-white p-6" aria-label="Account details">
        <p className="text-sm text-gray-500">
          Member since {profile?.createdAt ? profile.createdAt.toISOString().slice(0, 10) : "—"}
        </p>
        <div className="mt-4 max-w-md">
          <UserProfileForm
            user={{
              name: profile?.name ?? null,
              email: profile?.email ?? user.email,
              image: profile?.image ?? null,
            }}
          />
        </div>
      </section>

      <h2 className="mt-10 text-xl font-semibold">Your bookings</h2>
      <div className="mt-4">
        <ReservationDashboard
          reservations={dashboardReservations}
          now={now.toISOString()}
          emptyLabel="No bookings in this section."
        />
      </div>
    </DashboardLayout>
  );
}
