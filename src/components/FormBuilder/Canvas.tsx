"use client";


import { Dispatch, SetStateAction, useState } from "react";
import { DragDropContext, DropResult,  } from "@hello-pangea/dnd";
import { Field } from "@/types/Field";
import RenderField from "@/components/FormBuilder/RenderField";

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
}
export default function Canvas({ pages, setPages, activePageId }: Props) {
  
 
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [currentEditingField, setCurrentEditingField] = useState<Field | null>(null);



  const handleOnDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination) return;

    const reordered = Array.from(pages);
    const [removed] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, removed);

    setPages(reordered);
  };

 

  const deleteFieldFromPage = (fieldId: string) => {
    if (!activePageId) return;
    setPages(prev =>
      prev.map(p =>
        p.id === activePageId
          ? { ...p, fields: p.fields.filter(f => f.id !== fieldId) }
          : p
      )
    );
  };

  const editField = (field: Field) => {
    setCurrentEditingField(field);
    if (field.type === "rating") {
      setShowRatingModal(true);
    } else if (field.type === "multipleChoice") {
      setShowChoiceModal(true);
    }
  };


  return (
    <DragDropContext onDragEnd={handleOnDragEnd}> 
    
      {/* Main Canvas */}
<div className="flex-1 flex flex-col justify-center items-center p-4 overflow-y-auto bg-white rounded-lg shadow border">
  {activePageId ? (
    <div className="w-full max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">
        {pages.find(p => p.id === activePageId)?.title}
      </h1>
      <div className="space-y-4">
        {pages.find(p => p.id === activePageId)?.fields.map((field) => (
  <RenderField
    key={field.id}
    field={field}
    pages={pages}
    setPages={setPages}
    activePageId={activePageId}
    onEdit={() => editField(field)}
    onDelete={() => deleteFieldFromPage(field.id)}
  />
))}

      </div>
    </div>
  ) : (
    <p className="text-gray-400">Select a page to begin.</p>
  )}
</div>

 {/* Rating Modal */}
        {/* {showRatingModal && currentEditingField && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded p-6 w-96">
              <h2 className="text-lg font-bold mb-4">Select Rating Type</h2>
              <div className="space-y-2">
                {["Stars", "Scale 1-10"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setPages(prev =>
                        prev.map(p =>
                          p.id === activePageId
                            ? {
                                ...p,
                                fields: p.fields.map(f =>
                                  f.id === currentEditingField.id ? { ...f, ratingType: type } : f
                                ),
                              }
                            : p
                        )
                      );
                      setShowRatingModal(false);
                    }}
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    {type}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowRatingModal(false)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded w-full"
              >
                Close
              </button>
            </div>
          </div>
        )} */}

        {/* Multiple Choice Modal */}
        {/* {showChoiceModal && currentEditingField && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded p-6 w-96">
              <h2 className="text-lg font-bold mb-4">Add Options</h2>
              <div className="space-y-2">
                {currentEditingField.options?.map((opt, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        setPages(prev =>
                          prev.map(p =>
                            p.id === activePageId
                              ? {
                                  ...p,
                                  fields: p.fields.map(f =>
                                    f.id === currentEditingField.id
                                      ? {
                                          ...f,
                                          options: f.options?.map((o, i) =>
                                            i === idx ? e.target.value : o
                                          ),
                                        }
                                      : f
                                  ),
                                }
                              : p
                          )
                        );
                      }}
                      className="border rounded px-2 py-1 flex-1"
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setPages(prev =>
                    prev.map(p =>
                      p.id === activePageId
                        ? {
                            ...p,
                            fields: p.fields.map(f =>
                              f.id === currentEditingField.id
                                ? {
                                    ...f,
                                    options: f.options ? [...f.options, "New Option"] : ["New Option"],
                                  }
                                : f
                            ),
                          }
                        : p
                    )
                  );
                }}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full"
              >
                Add Option
              </button>

              <button
                onClick={() => setShowChoiceModal(false)}
                className="mt-2 bg-red-500 text-white px-4 py-2 rounded w-full"
              >
                Close
              </button>
            </div>
          </div>
        )} */}
    
     </DragDropContext>
    
  );
}