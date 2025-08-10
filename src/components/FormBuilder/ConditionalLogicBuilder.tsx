import { Field } from "@/types/Field";

interface ConditionalLogicBuilderProps {
  fields: Field[];
  selectedField: Field;
  updateField: (field: Field) => void;
}

export default function ConditionalLogicBuilder({
  fields,
  selectedField,
  updateField,
}: ConditionalLogicBuilderProps) {
  const handleConditionChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    updateField({
      ...selectedField,
      condition: {
        ...(selectedField.condition || {}),
        [name]: value,
      },
    });
  };

  return (
    <div className="mt-4 border-t pt-4">
      <h4 className="font-bold mb-3 text-lg">Conditional Logic</h4>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Field to Watch</label>
        <select
          name="fieldId"
          value={selectedField.condition?.fieldId || ""}
          onChange={handleConditionChange}
          className="border rounded p-2 w-full"
        >
          <option value="">Select Field</option>
          {fields
            .filter((f) => f.id !== selectedField.id)
            .map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Trigger Value</label>
        <input
          name="value"
          value={selectedField.condition?.value || ""}
          onChange={handleConditionChange}
          placeholder="Enter value to trigger condition"
          className="border rounded p-2 w-full"
        />
      </div>

      <div className="mb-2">
        <label className="block text-sm font-medium mb-1">Action</label>
        <select
          name="action"
          value={selectedField.condition?.action || ""}
          onChange={handleConditionChange}
          className="border rounded p-2 w-full"
        >
          <option value="">Select Action</option>
          <option value="show">Show</option>
          <option value="hide">Hide</option>
        </select>
      </div>
    </div>
  );
}
