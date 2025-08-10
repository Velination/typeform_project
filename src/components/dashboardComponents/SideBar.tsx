'use client';


import {  signOut } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import '../../app/globals.css';
import { Squares2X2Icon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import React from "react";



interface AdminType {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

interface FormType {
  id: string;
  title: string;
  description?: string | null;
  slug: string;
  createdAt: string;
  updatedAt: string | null;
  responses: { id: string }[];
}

type WorkspaceType = {
  id: string | null;
  name: string;
  createdAt?: string;
};

interface DashboardProps {
  admin: AdminType;
  forms: FormType[];
  workspaces: WorkspaceType[];
  selectedWorkspaceId: string | null;
}

export default function SideBar({ admin, forms, workspaces, selectedWorkspaceId }: DashboardProps) {
  
  const [showWorkspaceInput, setShowWorkspaceInput] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);
  const [workspaceList, setWorkspaceList] = useState(workspaces);
  const [selectedWorkspace, setSelectedWorkspace] = useState<WorkspaceType | null>(null);
  const [workspaceOptionsId, setWorkspaceOptionsId] = useState<string | null>(null);
  const [renameWorkspaceId, setRenameWorkspaceId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState<string>("");
 
  const [formList, setFormList] = useState<FormType[]>(forms);
  const workspaceMenuRef = useRef<HTMLDivElement | null>(null);
  

 useEffect(() => {
  const savedWorkspaceId = localStorage.getItem("selectedWorkspaceId");
  const initial =
    workspaces.find((ws) => ws.id === savedWorkspaceId) ||
    workspaces.find((ws) => ws.id === selectedWorkspaceId) ||
    workspaces[0] ||
    { id: null, name: "My workspace" };
  setSelectedWorkspace(initial);
}, [workspaces, selectedWorkspaceId]);

useEffect(() => {
  if (selectedWorkspace?.id) {
    localStorage.setItem("selectedWorkspaceId", selectedWorkspace.id);
  }
}, [selectedWorkspace]);

  // Fetch workspaces
  useEffect(() => {
    const fetchWorkspaces = async () => {
      const res = await fetch("/api/workspaces");
      if (res.ok) {
        const data = await res.json();
        setWorkspaceList(data);
        setSelectedWorkspace((prev) => (!prev || !prev.id) && data.length > 0 ? data[0] : prev);
      } else {
        console.error("Failed to fetch workspaces");
      }
    };
    fetchWorkspaces();
  }, []);

 

 



 



  // Fetch forms when selectedWorkspace changes
  useEffect(() => {
    if (selectedWorkspace && selectedWorkspace.id) {
      fetchFormsForWorkspace(selectedWorkspace.id);
    }
  }, [selectedWorkspace]);

  const fetchFormsForWorkspace = async (workspaceId: string | null) => {
    if (!workspaceId) return;
    const res = await fetch(`/api/forms?workspaceId=${workspaceId}`);
    if (res.ok) {
      const data = await res.json();
      setFormList(data);
    } else {
      console.error("Failed to fetch forms for workspace:", workspaceId);
    }
  };

  const handleCreateWorkspace = async () => {
    if (!newWorkspaceName.trim()) return;
    const res = await fetch("/api/workspaces", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newWorkspaceName.trim() }),
    });

    if (res.ok) {
      const newWorkspace = await res.json();
      setNewWorkspaceName("");
      setShowWorkspaceInput(false);

      const fetchRes = await fetch("/api/workspaces");
      if (fetchRes.ok) {
        const data = await fetchRes.json();
        setWorkspaceList(data);
        setSelectedWorkspace(data[0] || null);
      }
      setSelectedWorkspace(newWorkspace);
    } else {
      alert("Failed to create workspace");
    }
  };

  const handleDeleteWorkspace = async (workspaceId: string | null) => {
    if (!workspaceId) return;
    const confirmDelete = window.confirm("Are you sure you want to delete this workspace?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/workspaces/${workspaceId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        const updatedList = workspaceList.filter(ws => ws.id !== workspaceId);
        setWorkspaceList(updatedList);
        if (selectedWorkspace?.id === workspaceId) {
          setSelectedWorkspace(updatedList[0] || { id: null, name: "My workspace" });
        }
        alert("Workspace deleted successfully");
      } else {
        alert("Failed to delete workspace. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting workspace:", error);
      alert("An error occurred while deleting the workspace.");
    }
  };



 return (

 <aside className="w-64 bg-gray-800 border-r flex flex-col text-white">
        <div className="flex items-center space-x-2 p-4 border-b">
          <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
            {admin.email[0].toUpperCase()}
          </div>
          <span className="font-semibold">ADMIN</span>
        </div>

       <div className="flex items-center p-5 border-t border-b border-b-white bg-gray-800">
  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 mr-2" />
  <input
    type="text"
    placeholder="Search"
    className="w-full bg-gray-800 outline-none text-white"
  />
</div>


        <div className="p-4">
          <div className="flex items-center space-x-2 mb-2">
  <Squares2X2Icon className="h-5 w-5 text-gray-600" />
  <h3 className="text-blue-600 uppercase text-xs">Workspaces</h3>
</div>

          <div className="space-y-1">
            <button
              onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
              className="flex items-center justify-between w-full px-2 py-1 rounded hover:bg-gray-600"
            >
              <span>{selectedWorkspace?.name}</span>
              <span className="text-xs text-white">{formList.length}</span>
            </button>

            {showWorkspaceDropdown && (
              <div className="pl-4">
                {workspaceList.map((ws) => (
                  <div key={ws.id} className="flex flex-col text-sm py-1 px-2 rounded hover:bg-gray-600">
                    <div className="flex items-center justify-between">
                      <span onClick={() => setSelectedWorkspace(ws)} className="cursor-pointer">{ws.name}</span>
                      <button
                      
                        onClick={() => setWorkspaceOptionsId(workspaceOptionsId === ws.id ? null : ws.id)}
                        className="text-white hover:text-gray-800 "
                      >
                        ⋮
                      </button>
                    </div>

                    {workspaceOptionsId === ws.id && (
                      <div ref={workspaceMenuRef} className="mt-1 ml-4 bg-gray-600  border rounded shadow text-xs">
                        <button
                          onClick={() => {
                            setWorkspaceOptionsId(null);
                            handleDeleteWorkspace(ws.id);
                          }}
                          className="block w-full text-left px-2 py-1 text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => {
                            setWorkspaceOptionsId(null);
                            setRenameWorkspaceId(ws.id);
                            setRenameValue(ws.name);
                          }}
                          className="block w-full text-left px-2 py-1 hover:bg-gray-100"
                        >
                          Rename
                        </button>
                      </div>
                    )}

                    {renameWorkspaceId === ws.id && (
                      <div  className="mt-1 flex items-center space-x-2">
                        <input
                          type="text"
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          className="border rounded px-2 py-1 w-full text-sm"
                        />
                        <button
                          onClick={async () => {
                            if (!renameValue.trim()) return;
                            try {
                              const res = await fetch(`/api/workspaces/${ws.id}`, {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ name: renameValue.trim() }),
                              });
                              if (res.ok) {
                                const updated = workspaceList.map(w =>
                                  w.id === ws.id ? { ...w, name: renameValue.trim() } : w
                                );
                                setWorkspaceList(updated);
                                if (selectedWorkspace?.id === ws.id) {
                                  setSelectedWorkspace({ ...selectedWorkspace, name: renameValue.trim() });
                                }
                                setRenameWorkspaceId(null);
                              } else {
                                alert("Failed to rename workspace");
                              }
                            } catch (error) {
                              console.error("Error renaming workspace:", error);
                            }
                          }}
                          className="bg-blue-600 text-white px-2 py-1 rounded text-xs"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setRenameWorkspaceId(null)}
                          className="text-xs text-gray-500 hover:underline"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowWorkspaceInput(!showWorkspaceInput)}
              className="flex items-center justify-between w-full px-2 py-1 rounded hover:bg-gray-600 text-blue-600"
            >
              <span>+ Create Workspace</span>
            </button>

            {showWorkspaceInput && (
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="Workspace Name"
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  className="w-full border-b border-white px-2 py-1 bg-gray-800"
                />
                <button
                  onClick={handleCreateWorkspace}
                  className="mt-2 bg-blue-600 text-white px-2 py-1 rounded w-full"
                >
                  Add Workspace
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto p-3 border-t border-b border-b-white">
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="text-red-500 hover:text-red-800 w-full text-center"
          >
            Logout
          </button>
        </div>
      </aside>
     
  );
}