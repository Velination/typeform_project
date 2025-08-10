"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { Field } from "@/types/Field";
import { Dispatch, SetStateAction } from "react";

const fieldTypes: Field["type"][] = [
  "shortText", "longText", "email", "phone", "rating", "multipleChoice", "dropdown", "yesNo",
];

type Page = {
  id: string;
  title: string;
  fields: Field[];
};

interface Props {
  pages: Page[];
  setPages: Dispatch<SetStateAction<Page[]>>;
  activePageId: string | null;
  setActivePageId: Dispatch<SetStateAction<string | null>>;
  requiredToggle: boolean;
  setRequiredToggle: Dispatch<SetStateAction<boolean>>;
  selectedFieldType: Field["type"] | "";
  setSelectedFieldType: Dispatch<SetStateAction<Field["type"] | "">>;
  
}


export default function RightSideBar({pages, setPages, activePageId, setActivePageId, selectedFieldType, setSelectedFieldType, requiredToggle, setRequiredToggle}: Props) {

const [showToolsModal, setShowToolsModal] = useState(false);
// const [requiredToggle, setRequiredToggle] = useState(false);




  const handleOnDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination) return;

    const reordered = Array.from(pages);
    const [removed] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, removed);
    setPages(reordered);
  };

// Function to create an ending page
const createEndingPage = () => {
  const endingPageExists = pages.some(p => p.title === "Ending Page");
  if (!endingPageExists) {
    const newPage: Page = {
      id: `ending-${Date.now()}`,
      title: "Ending Page",
      fields: [],
    };
    setPages(prev => [...prev, newPage]);
    setActivePageId(newPage.id);
  } else {
    alert("Ending Page already exists.");
  }
};


  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
<div className="w-1/5 bg-gray-500 p-4 overflow-y-auto rounded-lg shadow border">
  <div className="mb-4">
  <label className="block text-sm font-medium mb-1"> Answer</label>
  <div className="w-full bg-gray-100 border border-gray-300 text-sm rounded px-4 py-2 text-gray-800">
    {selectedFieldType ? selectedFieldType : "No tool selected"}
  </div>
</div>




  <div className="flex items-center justify-between mb-4">
    <span className="text-sm font-medium">Required</span>
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={requiredToggle}
        onChange={() => setRequiredToggle(!requiredToggle)}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
    </label>
  </div>

  {/* Tools Modal */}
  {showToolsModal && (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Tools Available</h2>

        <div className="grid grid-cols-2 gap-4">
          {fieldTypes.map((type) => (
            <div
              key={type}
              onClick={() => {
                if (!activePageId) {
                  alert("Please select a page first");
                  return;
                }

                const newField: Field = {
                  id: uuidv4(),
                  type,
                  label: `${type} Label`,
                  required: requiredToggle,
                };

                setPages(prev =>
                  prev.map(p =>
                    p.id === activePageId
                      ? { ...p, fields: [...p.fields, newField] }
                      : p
                  )
                );

                setShowToolsModal(false);
              }}
              className="p-3 rounded border bg-gray-50 cursor-pointer text-sm hover:bg-gray-100 transition text-center"
            >
              {type}
            </div>
          ))}
        </div>

        <button
          onClick={() => setShowToolsModal(false)}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded w-full"
        >
          Close
        </button>
      </div>
    </div>
  )}

  {/* Ending Page Section */}
<div className="mt-auto pt-4">
  <div className="bg-gray-50 rounded p-2">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium">Ending Page</span>
      <button
        onClick={createEndingPage}
        className="bg-white rounded-full p-2 shadow hover:bg-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>

    {/* Render Ending Page */}
    {pages
      .filter(p => p.title === "Ending Page")
      .map((page) => (
        <div
          key={page.id}
          onClick={() => setActivePageId(page.id)}
          className={`bg-gray-200 rounded px-3 py-2 mb-2 text-sm cursor-pointer hover:bg-gray-100 ${
            activePageId === page.id ? "ring-2 ring-blue-500" : ""
          }`}
        >
          {page.title}
        </div>
      ))}
  </div>
</div>
</div>



    </DragDropContext>
     );
}