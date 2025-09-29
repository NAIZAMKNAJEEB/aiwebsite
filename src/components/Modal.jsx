"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Modal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded">
        Open Modal
      </button>

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <motion.div
            className="bg-white p-8 rounded-lg w-96"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <h2 className="text-xl font-bold mb-4">Subscribe</h2>
            <p className="mb-4">Enter your email to subscribe.</p>
            <input
              type="email"
              placeholder="Email"
              className="border px-3 py-2 w-full rounded mb-4"
            />
            <button
              onClick={() => setOpen(false)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}