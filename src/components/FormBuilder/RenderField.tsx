// components/RenderField.tsx
import { Field } from "@/types/Field";
import { Dispatch, SetStateAction } from "react";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';


type Page = {
  id: string;
  title: string;
  fields: Field[];
};

interface Props {
  field: Field;
  setPages: Dispatch<SetStateAction<Page[]>>;
  pages: Page[];
  activePageId: string | null;
  onEdit: () => void;
  onDelete: () => void;
}

export default function RenderField({
  field,
  setPages,
  pages,
  activePageId,
  onEdit,
  onDelete,
}: Props) {
  const updateField = (key: keyof Field, value: any) => {
    if (!activePageId) return;
    setPages((prev) =>
      prev.map((p) =>
        p.id === activePageId
          ? {
              ...p,
              fields: p.fields.map((f) =>
                f.id === field.id ? { ...f, [key]: value } : f
              ),
            }
          : p
      )
    );
  };

  return (
    <div className="space-y-2 relative group p-4 rounded shadow-sm bg-white">
     

      {/* --- Field Type Render Logic --- */}
      {(() => {
        switch (field.type) {
          // === BASIC TEXT INPUTS ===
          case "number":
             return(
              <div className="space-y-2">
      {field.type === "number" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
      
      <textarea
        placeholder="Type your answer here ...."
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />       
      
    </div>
             );
          case "shortText":
            return(
              <div className="space-y-2">
      {field.type === "shortText" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
      
      <textarea
        placeholder="Type your answer here ...."
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />       
      
    </div>
             );
          case "email":
             return(
              <div className="space-y-2">
      {field.type === "email" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
      
      <textarea
        placeholder="name@eample.com"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />       
      
    </div>
             );
          case "phone":
             return(
              <div className="space-y-2">
      {field.type === "phone" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
      
     <PhoneInput
  country={'NG'}
  onChange={(phone) => updateField('description', phone)}
  inputClass="!w-full !text-sm !py-2 !pl-10 !pr-3 !border !border-gray-300 !rounded focus:!border-green-500"
  containerClass="!w-full"
/>    
      
    </div>
             );
          
          case "website":
            return(
              <div className="space-y-2">
      {field.type === "website" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
      
      <textarea
        placeholder="HTTPS://"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />       
      
    </div>
             );
          case "address":
           return (
    <div className="space-y-2">
      {field.type === "address" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
       <label className="block text-sm font-medium text-gray-700 "> Address</label>
      <textarea
        placeholder="Block 65 Hensen Street"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />

       <label className="block text-sm font-medium text-gray-700 ">Address Line 2</label>
      <textarea
        placeholder=" Housing"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />
      
        

<label className="block text-sm font-medium text-gray-700 ">City/Town</label>
      <textarea
        placeholder="Ikeja"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />

      <label className="block text-sm font-medium text-gray-700 ">State/Region</label>
      <textarea
        placeholder="Lagos State"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />

       <label className="block text-sm font-medium text-gray-700 ">Zip/Post Code</label>
      <textarea
        placeholder="21375"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />

       <label className="block text-sm font-medium text-gray-700 ">country</label>
      <textarea
        placeholder="Nigeria"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />
      
       
      
    </div>
  );

          case "longText":
            return(
              <div className="space-y-2">
      {field.type === "longText" && (
  <>
    {/* Question Field */}
  <textarea
    value={field.question || ""}
    onChange={(e) => updateField("question", e.target.value)}
    className="w-full text-3xl border-gray-300 px-0 py-0 rounded focus:outline-none focus:border-green-500 transition 
               placeholder-black hover:placeholder-gray-400 italic "
    placeholder="Your question here..."
  />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-xl  border-gray-300 px-3 py-0 rounded italic focus:outline-none focus:border-green-500 placeholder-gray-500 hover:placeholder-gray-300 transition "
      placeholder="Description (optional)"
    />
  </>
)}
      
      
      <textarea
        placeholder="Type your answer here ..."
        onChange={(e) => updateField('', e.target.value)}
        className="w-full text-4xl border-b border-gray-300  focus:outline-none focus:border-blue-500 transition placeholder-blue-500 hover:placeholder-gray-400"  
      />       
      
    </div>
             );

          // === CHOICE TYPES ===
          case "multipleChoice":
            return(
               <div className="space-y-2">
      {field.type === "multipleChoice" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
     
                <ul className="mt-2 text-gray-600 text-sm space-y-1">
                  {field.options?.map((opt, idx) => <li key={idx}>{opt}</li>)}
                </ul>
                 <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Add Options
                </button>
      
     
      
    </div>
            );
          case "dropdown":
             return(
               <div className="space-y-2">
      {field.type === "dropdown" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
     
                <ul className="mt-2 text-gray-600 text-sm space-y-1">
                  {field.options?.map((opt, idx) => <li key={idx}>{opt}</li>)}
                </ul>
                 <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Add Options
                </button>
      
     
      
    </div>
            );
          case "pictureChoice":
            return(
               <div className="space-y-2">
      {field.type === "pictureChoice" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
     
                <ul className="mt-2 text-gray-600 text-sm space-y-1">
                  {field.options?.map((opt, idx) => <li key={idx}>{opt}</li>)}
                </ul>
                 <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Add Options
                </button>
      
     
      
    </div>
            );

          case "yesNo":
            return (
<div className="space-y-2">
               {field.type === "yesNo" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
              <div className="flex space-x-4 mt-2">
                <span className="px-3 py-1 border rounded">Yes</span>
                <span className="px-3 py-1 border rounded">No</span>
              </div>

               </div>
            );

          case "checkbox":
              return (
<div className="space-y-2">
               {field.type === "checkbox" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
              <div className="flex space-x-4 mt-2">
                <input type="checkbox" disabled />
                <textarea
        placeholder="Checkbox default description"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />  
              </div>

               </div>
            );
            return ;

          case "legal":
               return (
<div className="space-y-2">
               {field.type === "legal" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
              <div className="flex space-x-4 mt-2">
                <span className="px-3 py-1 border rounded">I accept</span>
                <span className="px-3 py-1 border rounded">I dont accept</span>
              </div>

               </div>
            );
            

          // === RATING + SCALE ===
          case "rating":
             return (
<div className="space-y-2">
               {field.type === "rating" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
              <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Pick Style
                </button>
                <div className="mt-2 text-gray-600 text-sm">
                  {field.ratingType ? `Selected: ${field.ratingType}` : "No rating type selected"}
                </div>

               </div>
            );
          case "ranking":
             return (
<div className="space-y-2">
               {field.type === "ranking" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
              <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Pick Style
                </button>
                <div className="mt-2 text-gray-600 text-sm">
                  {field.ratingType ? `Selected: ${field.ratingType}` : "No rating type selected"}
                </div>

               </div>
            );
          case "opinionScale":
          case "netPromoterScore":
            return (
              <>
              {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
                <button onClick={onEdit} className="text-sm bg-blue-500 text-white px-3 py-1 rounded">
                  Pick Style
                </button>
                <div className="mt-2 text-gray-600 text-sm">
                  {field.ratingType ? `Selected: ${field.ratingType}` : "No rating type selected"}
                </div>
              </>
            );

          // === MATRIX ===
          case "matrix":
           return (
<div className="space-y-2">
               {field.type === "matrix" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
               <div className="border p-2 rounded text-sm">
                 Matrix (Example): <br /> [Row x Column grid here]
               </div>

               </div>
            );
           

          // === DATE ===
          case "date":
            return <input type="date" className="border px-2 py-1 rounded" disabled />;

          // === FILE ===
          case "fileUpload":
            return <>

             {/* Question Field */}
  <textarea
    value={field.question || ""}
    onChange={(e) => updateField("question", e.target.value)}
    className="w-full text-3xl border-gray-300 px-0 py-0 rounded focus:outline-none focus:border-green-500 transition 
               placeholder-black hover:placeholder-gray-400 italic "
    placeholder="Your question here..."
  />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-xl  border-gray-300 px-3 py-0 rounded italic focus:outline-none focus:border-green-500 placeholder-gray-500 hover:placeholder-gray-300 transition "
      placeholder="Description (optional)"
    />
            <input type="file" className="border px-2 py-1 rounded" disabled />
             </>;

          //  === Contact ===
         case "contactInfo":
  return (
    <div className="space-y-2">
      {field.type === "contactInfo" && (
  <>
    {/* Question Field */}
    <textarea
      value={field.question || ""}
      onChange={(e) => updateField("question", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition"
      placeholder="Your question here. Recall information"
    />

    {/* Description Field (Optional) */}
    <textarea
      value={field.description || ""}
      onChange={(e) => updateField("description", e.target.value)}
      className="w-full text-sm border-b border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-green-500 transition mt-2"
      placeholder="Description (optional)"
    />
  </>
)}
      
       <label className="block text-sm font-medium text-gray-700 ">FirstName</label>
      <textarea
        placeholder="John"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"  
      />

       <label className="block text-sm font-medium text-gray-700 ">LastName</label>
      <textarea
        placeholder="Doe"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />
      
        <label className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
<PhoneInput
  country={'NG'}
  onChange={(phone) => updateField('description', phone)}
  inputClass="!w-full !text-sm !py-2 !pl-10 !pr-3 !border !border-gray-300 !rounded focus:!border-green-500"
  containerClass="!w-full"
/>

<label className="block text-sm font-medium text-gray-700 ">Email</label>
      <textarea
        placeholder="name@example.com"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />

      <label className="block text-sm font-medium text-gray-700 ">Company</label>
      <textarea
        placeholder="Celebration"
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full text-sm border-b border-gray-300 pt-2 mt-2 focus:outline-none focus:border-green-500 transition"
        
      />
      
       
      
    </div>
  );


          // === PAYMENT ===
          case "payment":
            return <div className="text-gray-600">[Payment field placeholder]</div>;

          default:
            return <div className="text-gray-400 text-sm">Unsupported field type</div>;
        }
      })()}

      {/* --- Delete Button --- */}
      <button onClick={onDelete} className="absolute top-2 right-2 text-red-500 opacity-0 group-hover:opacity-100 transition">
        ✕
      </button>
    </div>
  );
}
