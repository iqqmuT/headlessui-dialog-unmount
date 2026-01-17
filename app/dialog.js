"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";

export function DialogTest() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>Open dialog</button>
      <Dialog open={open} onClose={() => setOpen(false)} unmount={false} className="relative w-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
          <DialogPanel className="max-w-lg space-y-4 border bg-white p-12">
            Test dialog
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}
