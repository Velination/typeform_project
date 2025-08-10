"use client";

import { useState, useEffect } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { Field, FieldType } from "@/types/Field";
import LeftSideBar from "@/components/FormBuilder/LeftSidebar";
import Canvas from "@/components/FormBuilder/Canvas";
import RightSideBar from "@/components/FormBuilder/RightSidebar";
import Header from "@/components/FormBuilder/Header";

type Page = {
  id: string;
  title: string;
  fields: Field[];
};

export default function CreateFormPage() {
  const [pages, setPages] = useState<Page[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [selectedFieldType, setSelectedFieldType] = useState<Field["type"] | "">("");
  const [requiredToggle, setRequiredToggle] = useState(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");

   useEffect(() => {
    const storedId = localStorage.getItem("selectedWorkspaceId");
    if (storedId) {
      setWorkspaceId(storedId);
    }
  }, []);

  if (!workspaceId) {
    return <div className="p-4 text-red-500">Workspace ID not found. Please select a workspace from the dashboard.</div>;
  }


  const handleOnDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination) return;
    const reordered = Array.from(pages);
    const [removed] = reordered.splice(source.index, 1);
    reordered.splice(destination.index, 0, removed);
    setPages(reordered);
  };

 const formSchema = {
  title,
  description,
  pages,
};



  return (
    <DragDropContext onDragEnd={handleOnDragEnd}>
      <div className="flex flex-col h-screen bg-white p-2 space-y-0">
        {/* Top Header */}
        <Header
  formSchema={formSchema}
  workspaceId={workspaceId}
  setTitle={setTitle}
  setDescription={setDescription}
/>


        <div className="flex h-screen bg-white p-2 space-x-4">
          {/* Left Sidebar */}
          <LeftSideBar
            pages={pages}
            setPages={setPages}
            activePageId={activePageId}
            setActivePageId={setActivePageId}
            setSelectedFieldType={setSelectedFieldType}
            selectedFieldType={selectedFieldType}
            requiredToggle={requiredToggle}
          />

          {/* Main Canvas */}
          <Canvas
            pages={pages}
            setPages={setPages}
            activePageId={activePageId}
            setActivePageId={setActivePageId}
          />

          {/* Right Sidebar */}
          <RightSideBar
  pages={pages}
  setPages={setPages}
  activePageId={activePageId}
  setActivePageId={setActivePageId}
  requiredToggle={requiredToggle}
  setRequiredToggle={setRequiredToggle}
  selectedFieldType={selectedFieldType}
  setSelectedFieldType={setSelectedFieldType}
/>

        </div>
      </div>
    </DragDropContext>
  );
}
