/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchVendors,
  approveVendor,
  rejectVendor,
  deleteVendor,
} from "@/store/Slices/vendorSlice";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Check, X, Trash2 } from "lucide-react";
import Dialog from "@/components/Dailog";
import { motion } from "framer-motion";

const Vendors = () => {
  const dispatch = useDispatch();
  const { vendors = [], loading } = useSelector((state) => state.vendor);

  const [updatingVendor, setUpdatingVendor] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [vendorToDelete, setVendorToDelete] = useState(null);

  useEffect(() => {
    dispatch(fetchVendors());
  }, [dispatch]);

  const handleApprove = async (id) => {
    try {
      setUpdatingVendor(id);
      await dispatch(approveVendor(id)).unwrap();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingVendor(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setUpdatingVendor(id);
      await dispatch(rejectVendor(id)).unwrap();
      dispatch(fetchVendors());
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      setUpdatingVendor(id);
      await dispatch(deleteVendor(id)).unwrap();
      dispatch(fetchVendors());
    } catch (error) {
      console.log(error);
    }
  };

  const filteredVendors = vendors
    .filter((v) => {
      if (filter === "all") return true;
      if (filter === "approved") return v.isApproved;
      if (filter === "pending") return !v.isApproved;
      return true;
    })
    .filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
      >
        <h2 className="text-3xl font-bold text-gray-800">Vendor Management</h2>
        <p className="text-sm text-gray-500">
          Manage vendor approvals and platform access
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
        <Input
          placeholder=" Search vendor by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="md:w-64"
        />

        <select
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-gray-400"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg border border-gray-100">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3 text-left">Image</th>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500 animate-pulse"
                >
                  Loading vendors...
                </td>
              </tr>
            ) : filteredVendors.length > 0 ? (
              filteredVendors.map((v, index) => {
                const isUpdating = updatingVendor === v._id;
                return (
                  <motion.tr
                    key={v._id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-all duration-200"
                  >
                    {/* Image */}
                    <td className="px-6 py-4">
                      <img
                        src={`http://localhost:5000${v.profileImage}`}
                        alt={v.name}
                        className="w-10 h-10 rounded-full border border-gray-200 object-cover"
                      />
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4 font-medium text-gray-800 capitalize">
                      {v.name}
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 text-gray-600">{v.email}</td>

                    {/* Role */}
                    <td className="px-6 py-4 text-gray-700 capitalize">
                      <Badge
                        variant="outline"
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                      >
                        {v.role}
                      </Badge>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4 text-center">
                      {v.isApproved ? (
                        <Badge className="bg-green-100 text-green-700 border border-green-300">
                          Approved
                        </Badge>
                      ) : v.isRejected ? (
                        <Badge className="bg-red-100 text-red-700 border border-red-300">
                          Rejected
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-100 text-yellow-700 border border-yellow-300">
                          Pending
                        </Badge>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        {!v.isApproved && !v.isRejected && (
                          <>
                            <Button
                              size="sm"
                              disabled={isUpdating}
                              onClick={() => handleApprove(v._id)}
                              className="bg-green-600 hover:bg-green-700 text-white text-xs flex items-center gap-1"
                            >
                              <Check size={14} /> Approve
                            </Button>

                            <Button
                              size="sm"
                              disabled={isUpdating}
                              onClick={() => handleReject(v._id)}
                              className="bg-red-600 hover:bg-red-700 text-white text-xs flex items-center gap-1"
                            >
                              <X size={14} /> Reject
                            </Button>
                          </>
                        )}

                        <Trash2
                          size={16}
                          className="text-gray-500 hover:text-red-600 cursor-pointer transition"
                          onClick={() => setVendorToDelete(v)}
                        />
                      </div>
                    </td>
                  </motion.tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-8 text-gray-500 italic"
                >
                  No vendors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Dialog */}
      <Dialog
        vendor={vendorToDelete}
        open={!!vendorToDelete}
        setOpen={setVendorToDelete}
        onConfirm={handleDelete}
        isProcessing={updatingVendor === vendorToDelete?._id}
      />
    </div>
  );
};

export default Vendors;
