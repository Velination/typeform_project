import { useState } from "react";
import { Field } from "@/types/Field";

type FieldPreviewProps = {
  field: Field;
  onUpdate: (updatedField: Field) => void;
};

export default function FieldPreview({ field, onUpdate }: FieldPreviewProps) {
  const [label, setLabel] = useState(field.label || "");
  const [description, setDescription] = useState(field.description || "");
  const [options, setOptions] = useState(field.options || []);

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
    onUpdate({ ...field, options: updated });
  };

  const addOption = () => {
    const updated = [...options, `Choice ${options.length + 1}`];
    setOptions(updated);
    onUpdate({ ...field, options: updated });
  };

  return (
    <div className="space-y-2">
      {/* Editable Question */}
      <input
        type="text"
        value={label}
        onChange={(e) => {
          setLabel(e.target.value);
          onUpdate({ ...field, label: e.target.value });
        }}
        className="w-full text-lg font-semibold border-none focus:ring-0"
      />

      {/* Editable Description */}
      <input
        type="text"
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          onUpdate({ ...field, description: e.target.value });
        }}
        placeholder="Description (optional)"
        className="w-full text-gray-500 text-sm border-none focus:ring-0"
      />

      {/* Multiple Choice Options */}
      {field.type === "multipleChoice" && (
        <div className="space-y-2">
          {options.map((opt, i) => (
            <div key={i} className="flex items-center space-x-2">
              <span className="bg-gray-200 px-2 rounded text-xs">{String.fromCharCode(65 + i)}</span>
              <input
                type="text"
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                className="flex-1 border rounded px-2 py-1 text-sm"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addOption}
            className="text-blue-600 text-sm hover:underline"
          >
            Add choice
          </button>
        </div>
      )}
    </div>
  );
}
