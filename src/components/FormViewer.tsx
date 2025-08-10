import { useState } from "react";

interface Question {
  id: string;
  text: string;
  type: string;
  options?: string[];
}

interface FormType {
  title: string;
  description: string;
  questions: Question[];
}

export default function FormViewer({ form }: { form: FormType }) {
  const [step, setStep] = useState(0);
  const [responses, setResponses] = useState<{ [key: string]: any }>({});

  const handleNext = () => {
    if (step < form.questions.length - 1) setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep((prev) => prev - 1);
  };

  const handleChange = (questionId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const currentQuestion = form.questions[step];

  const renderField = (question: Question) => {
    const value = responses[question.id] || "";

    switch (question.type) {
      case "short_text":
        return (
           <textarea
        placeholder="Type your answer here ..."
        onChange={(e) => updateField('', e.target.value)}
        className="w-full text-4xl border-b border-gray-300  focus:outline-none focus:border-blue-500 transition placeholder-blue-500 hover:placeholder-gray-400"  
      />  
        );

      case "long_text":
        return (
          <textarea
        placeholder="Type your answer here ..."
        onChange={(e) => updateField('', e.target.value)}
        className="w-full text-4xl border-b border-gray-300  focus:outline-none focus:border-blue-500 transition placeholder-blue-500 hover:placeholder-gray-400"  
      />  
        );

      case "multiple_choice":
        return question.options?.map((opt) => (
          <label key={opt} className="block mb-2">
            <input
              type="radio"
              name={question.id}
              value={opt}
              checked={value === opt}
              onChange={() => handleChange(question.id, opt)}
              className="mr-2"
            />
            {opt}
          </label>
        ));

      case "checkbox":
        return question.options?.map((opt) => {
          const selected = Array.isArray(value) ? value.includes(opt) : false;
          return (
            <label key={opt} className="block mb-2">
              <input
                type="checkbox"
                value={opt}
                checked={selected}
                onChange={(e) => {
                  const checked = e.target.checked;
                  const prev = Array.isArray(responses[question.id])
                    ? responses[question.id]
                    : [];
                  const updated = checked
                    ? [...prev, opt]
                    : prev.filter((v: string) => v !== opt);
                  handleChange(question.id, updated);
                }}
                className="mr-2"
              />
              {opt}
            </label>
          );
        });

      case "dropdown":
        return (
          <select
            value={value}
            onChange={(e) => handleChange(question.id, e.target.value)}
            className="w-full border p-2"
          >
            <option value="">Select</option>
            {question.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      default:
        return (
         <textarea
        placeholder="Type your answe here ..."
        onChange={(e) => updateField('', e.target.value)}
        className="w-full text-4xl border-b border-gray-300  focus:outline-none focus:border-blue-500 transition placeholder-blue-500 hover:placeholder-gray-400"  
      />  
        );
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-4">{form.title}</h1>
      <p className="text-gray-600 mb-8">{form.description}</p>
      

      {!["welcome", "thank_you"].includes(currentQuestion.type) && (
        <div>
          <p className="mb-4 text-lg">{currentQuestion.text}</p>
          <div className="mb-6">{renderField(currentQuestion)}</div>

          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={handleBack}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
