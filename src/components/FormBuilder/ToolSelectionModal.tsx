import React from "react";
import { ToolOptions, ToolType } from "./RenderField";
import { motion, AnimatePresence } from "framer-motion";

interface ToolSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToolSelect: (tool: ToolType) => void;
}

export default function ToolSelectionModal({ isOpen, onClose, onToolSelect }: ToolSelectionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white w-full max-w-3xl rounded-lg shadow-lg p-6 overflow-y-auto max-h-[80vh]"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Add a Tool</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-800">✕</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {ToolOptions.map((tool) => (
                <button
                  key={tool.type}
                  onClick={() => {
                    onToolSelect(tool.type);
                    onClose();
                  }}
                  className="p-4 border rounded hover:bg-gray-100 text-sm text-center transition"
                >
                  {tool.label}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
