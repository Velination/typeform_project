import { Field } from "@/types/Field";
import ConditionalLogicBuilder from "./ConditionalLogicBuilder";

interface FieldConfigPanelProps {
  field: Field;
  fields: Field[];
  updateField: (field: Field) => void;
  close: () => void;
}

export default function FieldConfigPanel({ field, fields, updateField, close }: FieldConfigPanelProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateField({ ...field, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-80 bg-white border-l p-4 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Edit Field</h3>
        <button onClick={close} className="text-gray-500 hover:text-gray-700">X</button>
      </div>

      <label className="block mb-4">
        <span className="text-sm font-medium">Label:</span>
        <input
          type="text"
          name="label"
          value={field.label}
          onChange={handleChange}
          className="mt-1 block w-full border rounded p-2"
        />
      </label>

      {/* ✅ Add Conditional Logic */}
      <ConditionalLogicBuilder
        fields={fields}
        selectedField={field}
        updateField={updateField}
      />
    </div>
  );
}
