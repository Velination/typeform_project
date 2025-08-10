'use client';

import { getSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import '../../app/globals.css';
import { prisma } from "@/lib/prisma";
import React from "react";
import { ListBulletIcon, Squares2X2Icon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";
import { GetServerSidePropsContext } from "next";
import SideBar from "@/components/dashboardComponents/SideBar";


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

export default function Dashboard({ admin, forms, workspaces, selectedWorkspaceId }: DashboardProps) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showWorkspaceInput, setShowWorkspaceInput] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);
  const [workspaceList, setWorkspaceList] = useState(workspaces);
  const [selectedWorkspace, setSelectedWorkspace] = useState<WorkspaceType | null>(null);
  const [workspaceOptionsId, setWorkspaceOptionsId] = useState<string | null>(null);
  const [renameWorkspaceId, setRenameWorkspaceId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState<string>("");
  const [openFormMenuId, setOpenFormMenuId] = useState<string | null>(null);
  const [formList, setFormList] = useState<FormType[]>(forms);
  const workspaceMenuRef = useRef<HTMLDivElement | null>(null);
  const formMenuRef = useRef<HTMLDivElement | null>(null);
   const [isOpen, setIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("Filter"); // default label
  const dropdownRef = useRef<HTMLDivElement>(null);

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

 useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      workspaceMenuRef.current &&
      !workspaceMenuRef.current.contains(event.target as Node)
    ) {
      setWorkspaceOptionsId(null);
    }

    if (
      formMenuRef.current &&
      !formMenuRef.current.contains(event.target as Node)
    ) {
      setOpenFormMenuId(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  // Close when clicking outside
 useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);



  // Filter options
  const options = ["Date", "Store", "Rating"];

  // Handle selecting one
  function handleSelect(option: string) {
  setSelectedFilter(`Filter by ${option}`);
  setIsOpen(false);
  // 👉 Here you can also call your actual filter logic!
}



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
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
     <SideBar
      admin={admin}
  forms={formList}
  workspaces={workspaceList}
  selectedWorkspaceId={selectedWorkspace?.id || null}
     />

      {/* Main content */}
      <main className="flex-1 overflow-auto bg-gray-50 text-gray-950">
        <div className="max-w-6xl mx-auto p-4">
          <div className="flex justify-between items-center mb-6">
            <Link href={`/admin/create-form?workspaceId=${selectedWorkspace?.id}`}>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">
                + Create a new form
              </button>
            </Link>

 <div className="flex items-center space-x-2">
  {/* Filter Dropdown */}
  <div className="relative inline-block text-left" ref={dropdownRef}>
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="inline-flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium hover:bg-gray-50"
    >
      {selectedFilter}
      <svg
        className="ml-2 -mr-1 h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.584l3.71-4.353a.75.75 0 111.14.976l-4.25 5a.75.75 0 01-1.14 0l-4.25-5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </button>

    {isOpen && (
      <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
        <div className="py-1">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
            >
              Filter by {option}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>

  {/* View Toggle Buttons */}
  <div className="flex items-center space-x-1 rounded-lg border border-gray-300">
    <button
      onClick={() => setView("list")}
      className={`flex items-center space-x-1 px-3 py-1 rounded text-black ${view === "list" ? "bg-gray-400" : ""}`}
    >
      <ListBulletIcon className="h-5 w-5" />
      <span>List</span>
    </button>

    <button
      onClick={() => setView("grid")}
      className={`flex items-center space-x-1 px-3 py-1 rounded text-black ${view === "grid" ? "bg-gray-400" : ""}`}
    >
      <Squares2X2Icon className="h-5 w-5" />
      <span>Grid</span>
    </button>
  </div>
</div>


          </div>

          <h2 className="text-xl font-semibold mb-4 text-blue-600">My workspace</h2>
           <hr className="w-full border-t-2 border-gray-800 mb-6" />
          {view === "list" ? (
         <table className="w-full">
  <thead>
    <tr>
      <th className="text-left px-4 py-2">Title</th>
      <th className="text-left px-4 py-2">Responses</th>
      <th className="text-left px-4 py-2">Updated</th>
      <th className="text-left px-4 py-2">Completion</th>
      <th className="px-4 py-2"></th>
    </tr>
  </thead>
  <tbody>
    <AnimatePresence>
   {formList.map((form) => (
  <React.Fragment key={form.id}>
    <motion.tr
      key={form.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      onClick={() => window.location.href = `/admin/edit-form/${form.id}`}
      className="bg-white border border-b-gray-600 hover:bg-gray-50 rounded-md cursor-pointer "
    >
      <td className="px-4 py-3 flex items-center space-x-2">
        <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
          {form.title[0].toUpperCase()}
        </div>
        <span>{form.title}</span>
      </td>
      <td className="px-4 py-3">{form.responses.length}</td>
      <td className="px-4 py-3">{new Date(form.createdAt).toLocaleDateString()}</td>
      <td className="px-4 py-3">{Math.floor(Math.random() * 100)}%</td>
      <td className="px-4 py-3 text-right relative">
        <button
          onClick={(e) => {
            e.stopPropagation(); // 🛑 prevents row click
            setOpenFormMenuId(openFormMenuId === form.id ? null : form.id);
          }}
          className="px-2 py-1 rounded hover:bg-gray-200"
        >
          •••
        </button>

        {openFormMenuId === form.id && (
           <motion.div
            ref={formMenuRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-4 mt-2 w-48 bg-white border shadow rounded z-10"
          >
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Rename</button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Delete</button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Share</button>
            <button
             onClick={() => {
              const link = `${window.location.origin}/form/${form.id}`;
              navigator.clipboard.writeText(link);
              alert("Link copied to clipboard!");
              // setDropdownOpenId(null);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Copy Link</button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Results</button>
          </motion.div>
        )}
      </td>
   </motion.tr>

    {/* Separation row for spacing */}
    <tr>
     <td colSpan={5} className="h-5"></td>

    </tr>
  </React.Fragment>
))}
</AnimatePresence>

  </tbody>
</table>


          ) : (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {formList.map((form) => (
        <motion.div
          key={form.id}
          whileHover={{ scale: 1.03, boxShadow: "0 4px 14px rgba(0,0,0,0.1)" }}
          className="bg-white border rounded-lg overflow-hidden cursor-pointer transition"
        >
          {/* Top Placeholder Image or Color */}
          <div className="h-24 bg-orange-200 flex items-center justify-center">
            {/* Replace with <img src={form.imageUrl} /> if you have images */}
            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
          </div>

          {/* Form Details */}
          <div className="p-4 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-semibold">{form.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{form.responses.length} responses</p>
            </div>

            {/* Options button */}
            <button className="text-gray-500 hover:text-gray-700">•••</button>
            
            
          </div>
        </motion.div>
      ))}
    </div>
          )}
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await getSession(context);
  if (!session) {
    return {
      redirect: {
        destination: "/admin/login",
        permanent: false,
      },
    };
  }

  const { workspaceId } = context.query;

const workspaceIdParam = Array.isArray(workspaceId) ? workspaceId[0] : workspaceId;

const formsRaw = await prisma.form.findMany({
  where: { workspaceId: workspaceIdParam || undefined },
  include: { responses: true },
  orderBy: { createdAt: "desc" },
});


  const forms = formsRaw.map((form) => ({
    ...form,
    createdAt: form.createdAt.toISOString(),
    updatedAt: form.updatedAt ? form.updatedAt.toISOString() : null,
  }));

  const workspacesRaw = await prisma.workspace.findMany({
    orderBy: { createdAt: "desc" },
  });

  const workspaces = workspacesRaw.map((ws) => ({
    ...ws,
    createdAt: ws.createdAt.toISOString(),
  }));

  return {
    props: {
      admin: session.user,
      forms,
      workspaces,
      selectedWorkspaceId: workspaceId || null,
    },
  };
}
