// create-form.tsx page src/pages/admin/create-form.tsx
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import "survey-core/survey-core.fontless.css";
import "survey-creator-core/survey-creator-core.css";
import { useRouter } from "next/router";
import { SurveyCreator, SurveyCreatorComponent } from "survey-creator-react";

export default function CreateFormPage() {
  const creatorRef = useRef<SurveyCreator | null>(null);
  const router = useRouter();
  const [loaded, setLoaded] = useState(false); // new state

  useEffect(() => {
    const creator = new SurveyCreator({
      showLogicTab: true,
      isAutoSave: false,
    });

    creator.saveSurveyFunc = async (saveNo, callback) => {
      const survey = creator.JSON;
      try {
        const res = await fetch("/api/forms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: survey.title || "Untitled Form",
            description: survey.description || "",
            schema: survey,
          }),
        });

        if (res.ok) {
          callback(saveNo, true);
          router.push("/admin/dashboard");
        } else {
          callback(saveNo, false);
          alert("Failed to save form");
        }
      } catch (error) {
        console.error("Error saving form:", error);
        callback(saveNo, false);
        alert("An error occurred while saving.");
      }
    };

    creatorRef.current = creator;
    setLoaded(true); // force rerender after creator is set
  }, [router]);

  return (
    <div className="w-full h-screen">
      {loaded && creatorRef.current && (
        <SurveyCreatorComponent creator={creatorRef.current} />
      )}
    </div>
  );
}



// forms.ts for the api src/pages/api/forms.ts 
import { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const { title, description, schema } = req.body;

    if (!title || !schema) {
      return res.status(400).json({ error: "Title and schema are required." });
    }

    try {
      const form = await prisma.form.create({
        data: {
          title,
          description: description || "", // fallback to empty string if undefined
          schema,
          slug: `${title.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
        },
      });

      return res.status(200).json(form);
    } catch (error) {
      console.error("Failed to create form:", error);
      return res.status(500).json({ error: "Failed to create form." });
    } finally {
      await prisma.$disconnect(); // ensure connection is closed after request
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res
      .status(405)
      .end(`Method ${req.method} Not Allowed. Only POST supported.`);
  }
}



// form.io
'use client';

import { useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";

const FormBuilder = dynamic(
  () => import("@formio/react").then((mod) => mod.FormBuilder),
  { ssr: false }
);

type FormioSchema = {
  display: string;
  components: any[];
  [key: string]: any;
};

export default function CreateFormPage() {
  const router = useRouter();
  const { workspaceId } = router.query;

  const [formSchema, setFormSchema] = useState<FormioSchema>({
    display: "form",
    components: [],
  });

  const handleSave = async () => {
    if (!workspaceId || typeof workspaceId !== "string") {
      alert("Workspace ID not found.");
      return;
    }

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formSchema.title || "Untitled Form",
          description: formSchema.description || "",
          schema: formSchema,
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
    <div className="w-full h-screen p-4 overflow-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Create New Form</h1>
        <button
          onClick={handleSave}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Save Form
        </button>
      </div>

      <FormBuilder
        form={formSchema}
        onChange={(schema: FormioSchema) => setFormSchema(schema)}
      />
    </div>
  );
}
