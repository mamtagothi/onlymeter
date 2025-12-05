import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../Central_Store/app_context.jsx";
import Swal from "sweetalert2";

export default function DriverDetail() {
  const { id } = useParams();
  const { baseUrl, getLocationFromCoords } = useAppContext();

  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await fetch(`${baseUrl}/driver/${id}/`);
        if (!res.ok) throw new Error("Failed to fetch driver details");
        const data = await res.json();

        const driverData = data.data || data;
        const location = await getLocationFromCoords(driverData.lat, driverData.lng);
        setDriver({ ...driverData, location });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDriver();
  }, [baseUrl, getLocationFromCoords, id]);

  const handleVerificationUpdate = async (status) => {
    const confirmResult = await Swal.fire({
      title: `Are you sure?`,
      text: `You are about to mark this driver as "${status}".`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${status}`,
      cancelButtonText: "Cancel",
      confirmButtonColor: status === "approved" ? "#16a34a" : "#dc2626",
      cancelButtonColor: "#6b7280",
    });

    if (!confirmResult.isConfirmed) return;

    try {
      setUpdating(true);
      const res = await fetch(`${baseUrl}/driver/${id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ verification: status }),
      });

      if (!res.ok) throw new Error("Failed to update verification status");

      const updated = await res.json();
      const updatedData = updated.data || updated;

      setDriver((prev) => ({
        ...prev,
        verification: updatedData.verification,
      }));

      Swal.fire({
        title: "Success!",
        text: `Driver verification status updated to "${status}".`,
        icon: "success",
        confirmButtonColor: "#2563eb",
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while updating verification.",
        icon: "error",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setUpdating(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        Loading...
      </div>
    );

  if (!driver)
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        No driver found.
      </div>
    );

  function formatDate(d) {
    const dt = new Date(d);
    return dt.toLocaleString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h1 className="text-xl font-semibold text-gray-900">Driver Detail</h1>
        <div className="text-sm text-gray-500">
          Dashboard <Link to="/dashboard/driver">/ Drivers</Link>{" "}
          <span className="text-orange-500">/ Driver Detail</span>
        </div>
      </div>

      {/* Details Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Personal Details
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <Detail label="Name" value={driver.name} />
            <Detail label="Email" value={driver.email} />
            <Detail label="Phone Number" value={driver.phone} />
            <Detail
              label="Status"
              value={driver.status}
              className={
                driver.status === "online" ? "text-green-600" : "text-red-600"
              }
            />
            <div className="flex items-center">
              <span className="font-medium w-40">Verification</span>
              <span className="mr-2">:</span>
              <span
                className={`capitalize ${
                  driver.verification === "approved"
                    ? "text-green-600"
                    : driver.verification === "failed"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {driver.verification}
              </span>
            </div>

            {/* Action Buttons for Verification */}
            {driver.verification !== "approved" && (
              <div className="flex space-x-3 mt-3">
                <button
                  onClick={() => handleVerificationUpdate("approved")}
                  disabled={updating}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-lg text-sm disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleVerificationUpdate("failed")}
                  disabled={updating}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-lg text-sm disabled:opacity-50"
                >
                  Fail
                </button>
              </div>
            )}

            <Detail
              label="Created At"
              value={driver.created_at ? formatDate(driver.created_at) : "-"}
            />
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Vehicle Details
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <Detail label="Brand" value={driver?.select_vehicle_data?.brand || "-"} />
            <Detail label="Model" value={driver?.select_vehicle_data?.model || "-"} />
            <Detail label="Type" value={driver?.select_vehicle_data?.type || "-"} />
            <Detail label="Vehicle Mode" value={driver?.select_vehicle_data?.vehicleMode || "-"} />
            <Detail label="Seats" value={driver?.select_vehicle_data?.seats || "-"} />
            <Detail label="Fuel Type" value={driver?.select_vehicle_data?.fuelType || "-"} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* License Details */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            License Details
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <Detail label="License Number" value={driver.license_no} />
            <Detail label="License Expiry Date" value={driver.license_expiry} />
            {driver.license_doc && (
              <a
                href={`https://onlymeterindia.info${driver.license_doc}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`https://onlymeterindia.info${driver.license_doc}`}
                  alt="License"
                  className="h-32 w-48 object-cover rounded-md border border-gray-300 cursor-pointer hover:opacity-80"
                />
              </a>
            )}
          </div>
        </div>

        {/* Membership Details */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Membership Details
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <Detail label="Membership Type" value={driver.membership_type} />
            <Detail label="Plan Purchased ID" value={driver.plan_purchased_id} />
            <Detail label="Subscription ID" value={driver.subscription_id} />
            <Detail
              label="Plan Purchased On"
              value={
                driver.plan_purchased_date_time
                  ? formatDate(driver.plan_purchased_date_time)
                  : "-"
              }
            />
            <Detail
              label="Plan Expiry Date"
              value={
                driver.plan_expire_date_time
                  ? formatDate(driver.plan_expire_date_time)
                  : "-"
              }
            />
          </div>
        </div>
      </div>

      {/* Address / Location */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Location</h2>
        <p className="text-sm text-gray-600">
          {driver.location || "Location not available"}
        </p>
      </div>
    </div>
  );
}

/* 📦 Reusable Detail Row */
function Detail({ label, value, className }) {
  return (
    <div className="flex">
      <span className="font-medium w-40">{label}</span>
      <span className="mr-2">:</span>
      <span className={className || ""}>{value || "-"}</span>
    </div>
  );
}
