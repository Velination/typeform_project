"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { DragDropContext, DropResult, Droppable, Draggable } from "@hello-pangea/dnd";
import { Field, FieldType } from "@/types/Field";
import FieldIcon from "@/components/FieldIcon";
import { Dispatch, SetStateAction } from "react";
import { ToolIconMap } from "@/components/ToolIconMap";

const fieldTypeLabels: Record<FieldType, string> = {
  shortText: 'Short Text',
  longText: 'Long Text',
  email: 'Email',
  phone: 'Phone Number',
  rating: 'Rating',
  multipleChoice: 'Multiple Choice',
  dropdown: 'Dropdown',
  yesNo: 'Yes / No',
  contactInfo: 'Contact Info',
  address: 'Address',
  website: 'Website',
  pictureChoice: 'Picture Choice',
  legal: 'Legal',
  checkbox: 'Checkbox',
  netPromoterScore: 'Net Promoter Score',
  opinionScale: 'Opinion Scale',
  ranking: 'Ranking',
  matrix: 'Matrix',
  number: 'Number',
  date: 'Date',
  payment: 'Payment',
  fileUpload: 'File Upload'
};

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
  selectedFieldType: FieldType | null;
  setSelectedFieldType: Dispatch<SetStateAction<FieldType | null>>;
  requiredToggle: boolean;
}


export default function LeftSideBar({ pages, setPages, activePageId, setActivePageId, selectedFieldType, setSelectedFieldType, requiredToggle}: Props) {

  const [showToolbox, setShowToolbox] = useState(false);
  const [showActions, setShowActions] = useState<string | null>(null);


  
  

  const handleOnDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination) return;

    const reordered = Array.from(pages);
    const [removed] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, removed);

    setPages(reordered);
  };

  const duplicatePage = (pageId: string) => {
    const page = pages.find(p => p.id === pageId);
    if (!page) return;
    const newPage = {
      ...page,
      id: `page-${Date.now()}`,
      title: `${page.title} Copy`,
    };
    setPages([...pages, newPage]);
  };

  const deletePage = (pageId: string) => {
    setPages(pages.filter(p => p.id !== pageId));
    if (activePageId === pageId) setActivePageId(null);
  };

  const createWelcomePage = () => {
    const welcomePageExists = pages.some(p => p.title === "Welcome Page");
    if (!welcomePageExists) {
      const newPage: Page = {
        id: `welcome-${Date.now()}`,
        title: "Welcome Page",
        fields: [],
      };
      setPages(prev => [...prev, newPage]);
      setActivePageId(newPage.id);
    } else {
      alert("Welcome Page already exists.");
    }
  };

  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
      <div className="w-1/5 bg-gray-500 p-4 overflow-y-auto rounded-lg shadow border">
        <button
          onClick={() => {
            const activePage = pages.find(p => p.id === activePageId);
            if (!activePageId || !activePage || activePage.fields.length > 0) {
              const newPage: Page = {
                id: `page-${Date.now()}`,
                title: "Page",
                fields: [],
              };
              setPages(prev => [...prev, newPage]);
              setActivePageId(newPage.id);
            }
            setShowToolbox(true);
          }}
          className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded mb-4 w-full"
        >
          Add content
        </button>

        {showToolbox && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg  relative p-6 pt-10  max-w-4xl w-full">
              <button
                onClick={() => setShowToolbox(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>
              <h2 className="text-lg font-bold mb-4 text-center">Choose a Field</h2>
              <div className="grid grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto">
                {(Object.keys(fieldTypeLabels) as FieldType[]).map((type) => (
                  <div
  key={type}
 onClick={() => {
  if (!activePageId) {
    alert("Please select a page first");
    return;
  }

  setSelectedFieldType(type); // Update the dropdown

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

  setShowToolbox(false); // Close modal
}}


  className="flex flex-col items-center justify-center p-3 rounded border bg-gray-50 cursor-pointer text-center text-xs hover:bg-gray-100 transition"
>
  <div className="text-xl mb-2">{ToolIconMap[type]}</div>
  <div>{fieldTypeLabels[type]}</div>
</div>

                ))}
              </div>
            </div>
          </div>
        )}

        <h2 className="text-lg font-bold mb-4">Pages</h2>

        <Droppable droppableId="pages">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {pages.filter(p => p.title !== "Welcome Page" && p.title !== "Ending Page").map((page, index) => (
                <Draggable key={page.id} draggableId={page.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`relative bg-gray-100 rounded px-4 py-2 mb-2 cursor-pointer hover:bg-gray-200 transition group ${activePageId === page.id ? "ring-2 ring-blue-500" : ""}`}
                      onClick={() => setActivePageId(page.id)}
                    >
                      <div className="flex items-center space-x-2">
                        {page.fields[0] && (
                          <FieldIcon type={page.fields[0].type} className="w-4 h-4 text-gray-500" />
                        )}
                        <span>{page.title}</span>
                      </div>

                      <div className="absolute top-2 right-5 opacity-0 group-hover:opacity-100 transition">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowActions(showActions === page.id ? null : page.id);
                          }}
                          className="text-gray-600 hover:text-gray-800"
                        >
                          ⋮
                        </button>
                        {showActions === page.id && (
                          <div className="mt-2 bg-white border rounded shadow p-2 space-y-1 absolute right-0 z-50">
                            <button
                              onClick={() => duplicatePage(page.id)}
                              className="block w-full text-left text-sm hover:bg-gray-100 px-2 py-1 rounded"
                            >
                              Duplicate
                            </button>
                            <button
                              onClick={() => deletePage(page.id)}
                              className="block w-full text-left text-sm text-red-600 hover:bg-gray-100 px-2 py-1 rounded"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        <div className="mt-auto pt-4">
          <div className="bg-gray-200 rounded p-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Welcome Page</span>
              <button
                onClick={createWelcomePage}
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
            {pages.filter(p => p.title === "Welcome Page").map((page) => (
              <div
                key={page.id}
                onClick={() => setActivePageId(page.id)}
                className={`bg-gray-200 rounded px-3 py-2 mb-2 text-sm cursor-pointer hover:bg-gray-100 ${activePageId === page.id ? "ring-2 ring-blue-500" : ""}`}
              >
                <div className="flex items-center justify-between">
                  {page.title}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deletePage(page.id);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DragDropContext>
  );
}
