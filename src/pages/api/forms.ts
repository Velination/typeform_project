import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const { workspaceId } = req.query;

    if (!workspaceId || typeof workspaceId !== "string") {
      return res.status(400).json({ error: "workspaceId is required" });
    }

    try {
      const forms = await prisma.form.findMany({
        where: { workspaceId },
        include: { responses: true },
        orderBy: { createdAt: "desc" },
      });

      const formatted = forms.map((form) => ({
        ...form,
        createdAt: form.createdAt.toISOString(),
        updatedAt: form.updatedAt ? form.updatedAt.toISOString() : null,
      }));

      return res.status(200).json(formatted);
    } catch (error) {
      console.error("Failed to fetch forms:", error);
      return res.status(500).json({ error: "Failed to fetch forms" });
    }
  }

  if (req.method === "POST") {
  const { title, description, schema, workspaceId } = req.body;

  if (!title || !schema || !workspaceId) {
    return res.status(400).json({ error: "Title, schema, and workspaceId are required." });
  }

  try {
    // 1. Create the form
    const form = await prisma.form.create({
      data: {
        title,
        description: description || "",
        schema,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now(),
        workspace: {
          connect: { id: workspaceId },
        },
      },
    });

    // 2. Extract questions from schema and save to Question table
    const questionsToCreate = [];

    schema.pages?.forEach((page: any, pageIndex: number) => {
      page.fields?.forEach((field: any, fieldIndex: number) => {
        // Skip welcome and submit fields if you only want questions
        if (field.type !== "welcome" && field.type !== "submit") {
          questionsToCreate.push({
            formId: form.id,
            text: field.question || "Untitled",
            type: field.type,
            options: field.options || [],
            order: fieldIndex + pageIndex * 100, // for ordering across pages
          });
        }
      });
    });

    if (questionsToCreate.length > 0) {
      await prisma.question.createMany({
        data: questionsToCreate,
      });
    }

    return res.status(200).json(form);
  } catch (error) {
    console.error("Failed to create form:", error);
    return res.status(500).json({ error: "Failed to create form." });
  }
}


  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
