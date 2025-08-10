"use client";

import { useState } from "react";
import { useRouter } from "next/router";





interface HeaderProps {
  formSchema: any;
  workspaceId: string;
  setTitle: (title: string) => void;
  setDescription: (desc: string) => void;
}


export default function Header({ formSchema, workspaceId }: HeaderProps) {

 
 const [activeTab, setActiveTab] = useState("content");
 const router = useRouter();
//  const [pages, setPages] = useState<Page[]>([]);
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');



 const handleSave = async () => {
  if (!workspaceId || typeof workspaceId !== "string") {
    alert("Workspace ID not found.");
    return;
  }

  // const formSchema = {
  //   title,
  //   description,
  //   pages,
  // };

  try {
    const res = await fetch("/api/forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title || "Untitled Form",
        description: description || "",
        schema: formSchema, // You construct it from local state
        workspaceId,
      }),
    });

    if (res.ok) {
      alert("Form saved successfully!");
      router.push("/admin/dashboard");
    } else {
      alert("Failed to save form");
    }
  } catch (error) {
    console.error("Error saving form:", error);
    alert("An error occurred while saving.");
  }
};


 return (

<div className="flex bg-white p-1 space-x-4">
  {/* Left Header */}
  <div className="w-1/5  bg-gray-200 p-1 rounded-lg shadow border flex justify-center items-center">
    <span className="text-lg font-bold">Form Builder</span>
  </div>

  {/* Center Header */}
 <div className="flex-1 bg-gray-100 p-1 rounded-lg shadow border flex  space-x-6">
    <button className="bg-gray-100 hover:bg-gray-300 text-black px-6 py-1 rounded">
      Design
    </button>

     <div className="h-8 border-l-2 border-gray-200 flex items-center"></div>

       <button className="group relative flex items-center justify-center text-gray-700 hover:text-black">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0c0 5.523-4.477 10-10 10S1 17.523 1 12 5.477 2 11 2s10 4.477 10 10z" />
    </svg>
    <span className="absolute top-full mt-2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
      Preview
    </span>
  </button>



  {/* Mobile View Button */}
   <button className="group relative flex items-center justify-center text-gray-700 hover:text-black">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z" />
    </svg>
    <span className="absolute top-full mt-2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
      Mobile View
    </span>
  </button>

  <div className="flex-1 bg-gray-100 flex items-center justify-end space-x-4">
      {/* Content Button */}
      <button
        onClick={() => setActiveTab("content")}
        className={`px-2 py-1 rounded ${
          activeTab === "content" ? "bg-gray-300 text-black" : "bg-gray-100 text-black hover:bg-gray-300"
        }`}
      >
        Content
      </button>

      <div className="h-8 border-l-2 border-gray-200 flex items-center"></div>

      {/* Workflow Button */}
      <button
        onClick={() => setActiveTab("workflow")}
        className={`px-2 py-1 rounded ${
          activeTab === "workflow" ? "bg-gray-300 text-black" : "bg-gray-100 text-black hover:bg-gray-300"
        }`}
      >
        Workflow
      </button>

      <div className="h-8 border-l-2 border-gray-200 flex items-center"></div>

      {/* Share Button */}
      <button className="flex items-center space-x-2 bg-gray-100 text-black px-4 py-1 rounded hover:bg-gray-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 12v.01M12 12v.01M20 12v.01M12 6v.01M12 18v.01"
          />
        </svg>
        <span>Share</span>
      </button>
    </div>


  </div>

  {/* Right Header */}
  <div className="w-1/5 bg-gray-200 p-1 rounded-lg shadow border flex justify-center items-center">
    <button 
    onClick={handleSave} 
    className="bg-gray-100 hover:bg-gray-300 text-black px-6 py-1 rounded">
      Save
    </button>
  </div>
</div>

 );
}