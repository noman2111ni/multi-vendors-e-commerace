import React from "react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const Dialog = ({ vendor, open, setOpen, onConfirm, isProcessing }) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {/* Trigger element is handled by parent */}
      </AlertDialogTrigger>

      <AlertDialogContent className="rounded-xl border-0 shadow-lg">
        <AlertDialogHeader className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white p-4 rounded-t-xl">
          <AlertDialogTitle className="text-lg font-bold">
            Delete Vendor
          </AlertDialogTitle> 
          <AlertDialogDescription className="text-white/90 mt-1">
            Are you sure you want to delete <strong>{vendor?.name}</strong>? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex justify-end gap-2 mt-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setOpen(false)}
            className="border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white hover:from-gray-500 hover:via-gray-600 hover:to-gray-700"
            onClick={() => onConfirm(vendor._id)}
            disabled={isProcessing}
          >
            {isProcessing ? "Deleting..." : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Dialog;
