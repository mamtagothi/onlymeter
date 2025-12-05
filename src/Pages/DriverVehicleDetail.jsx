import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../Central_Store/app_context.jsx";

export default function DriverDetail() {
  const { id } = useParams();
  const { baseUrl } = useAppContext();

  const [driverVehicleData, setDriverVehicleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await fetch(`${baseUrl}/driver_vehicle/${id}/`);
        if (!res.ok) throw new Error("Failed to fetch driver details");
        const data = await res.json();
        setDriverVehicleData(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDriver();
  }, [baseUrl, id]);

  const handleApprove = async () => {
    setUpdating(true);
    setMessage("");

    try {
      const res = await fetch(`${baseUrl}/driver_vehicle/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified: true }),
      });

      if (!res.ok) throw new Error("Failed to approve verification");

      const data = await res.json();
      setDriverVehicleData((prev) => ({ ...prev, verified: true }));
      setMessage("Driver verification approved successfully!");
    } catch (error) {
      setMessage("Error: Unable to approve verification.");
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        Loading...
      </div>
    );
  }

  if (!driverVehicleData) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        No driver vehicle found.
      </div>
    );
  }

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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Driver Vehicle Detail
          </h1>
          <div className="text-sm text-gray-500">
            Dashboard <Link to="/dashboard/driver-vehicles">/ Driver Vehicle</Link>{" "}
            <span className="text-orange-500">/ Detail</span>
          </div>
        </div>

        {/* Approve Button */}
        {!driverVehicleData.verified ? (
          <button
            onClick={handleApprove}
            disabled={updating}
            className={`px-4 py-2 rounded-md text-white ${
              updating
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {updating ? "Approving..." : "Approve Verification"}
          </button>
        ) : (
          <span className="text-green-600 font-medium">Verified ✅</span>
        )}
      </div>

      {message && (
        <div
          className={`p-3 rounded-md text-sm ${
            message.startsWith("Error")
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-green-100 text-green-700 border border-green-300"
          }`}
        >
          {message}
        </div>
      )}

      {/* Driver + Vehicle Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Driver Info */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Driver Information
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex">
              <span className="font-medium w-36">Name</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.driver_data.name}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-36">Email</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.driver_data.email}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-36">Phone</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.driver_data.phone}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-36">Status</span>
              <span className="mr-2">:</span>
              <span
                className={`${
                  driverVehicleData.driver_data.status === "online"
                    ? "text-green-600"
                    : "text-red-600"
                } font-medium`}
              >
                {driverVehicleData.driver_data.status}
              </span>
            </div>
            <div className="flex">
              <span className="font-medium w-36">Verified</span>
              <span className="mr-2">:</span>
              <span
                className={`${
                  driverVehicleData.verified ? "text-green-600" : "text-red-600"
                } font-medium`}
              >
                {driverVehicleData.verified ? "Yes" : "No"}
              </span>
            </div>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Vehicle Information
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex">
              <span className="font-medium w-40">Brand</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.vehicle_type_data.brand}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-40">Model</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.vehicle_type_data.model}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-40">Type</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.vehicle_type_data.type}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-40">Seats</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.vehicle_type_data.seats}</span>
            </div>
            <div className="flex">
              <span className="font-medium w-40">Fuel Type</span>
              <span className="mr-2">:</span>
              <span>{driverVehicleData.vehicle_type_data.fuelType}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Documents */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Vehicle Documents
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-700">RC Number:</p>
            <p className="text-sm text-gray-600 mb-2">
              {driverVehicleData.rc_number || "-"}
            </p>
            {driverVehicleData.rc_image && (
              <img
                src={`${baseUrl}${driverVehicleData.rc_image}`}
                alt="RC Document"
                className="h-40 w-64 object-cover rounded-md border border-gray-300 cursor-pointer hover:scale-105 transition-transform"
                onClick={() =>
                  window.open(`${baseUrl}${driverVehicleData.rc_image}`, "_blank")
                }
              />
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700">
              Insurance Number:
            </p>
            <p className="text-sm text-gray-600 mb-2">
              {driverVehicleData.insurance_number || "-"}
            </p>
            {driverVehicleData.insurance_image && (
              <img
                src={`${baseUrl}${driverVehicleData.insurance_image}`}
                alt="Insurance Document"
                className="h-40 w-64 object-cover rounded-md border border-gray-300 cursor-pointer hover:scale-105 transition-transform"
                onClick={() =>
                  window.open(
                    `${baseUrl}${driverVehicleData.insurance_image}`,
                    "_blank"
                  )
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* Extra Info */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Additional Info
        </h2>
        <div className="space-y-2 text-sm text-gray-700">
          <div className="flex">
            <span className="font-medium w-40">Share Status</span>
            <span className="mr-2">:</span>
            <span>{driverVehicleData.share_status || "-"}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-40">Ownership Type</span>
            <span className="mr-2">:</span>
            <span>{driverVehicleData.ownership_type || "-"}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-40">Created At</span>
            <span className="mr-2">:</span>
            <span>{formatDate(driverVehicleData.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
