import React from "react";
import { checkAdminAuth } from "@/app/actions/adminActions";
import { getAllProducts, getAllBookings, getAllOrders } from "@/db";
import AdminConsole from "@/components/AdminConsole";
import AdminLogin from "@/components/AdminLogin";

export default async function AdminPage() {
  const isAuthenticated = await checkAdminAuth();

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  const [products, bookings, orders] = await Promise.all([
    getAllProducts(),
    getAllBookings(),
    getAllOrders(),
  ]);

  return (
    <div className="w-full bg-surface py-8 md:py-12 min-h-screen">
      <AdminConsole
        initialProducts={products}
        initialBookings={bookings}
        initialOrders={orders}
      />
    </div>
  );
}
