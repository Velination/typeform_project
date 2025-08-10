// pages/api/workspaces/[id].ts

import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Workspace ID is required" });
  }

  try {
    if (req.method === "PUT") {
      const { name } = req.body;

      if (!name || !name.trim()) {
        return res.status(400).json({ error: "Workspace name is required." });
      }

      const updatedWorkspace = await prisma.workspace.update({
        where: { id },
        data: { name: name.trim() },
      });

      return res.status(200).json({
        ...updatedWorkspace,
        createdAt: updatedWorkspace.createdAt.toISOString(),
      });

    } else if (req.method === "DELETE") {
      await prisma.workspace.delete({
        where: { id },
      });

      return res.status(200).json({ message: "Workspace deleted successfully." });

    } else {
      res.setHeader("Allow", ["PUT", "DELETE"]);
      return res.status(405).json({ error: `Method ${req.method} not allowed.` });
    }
  } catch (error) {
    console.error("Workspace API error:", error);
    return res.status(500).json({ error: "Internal server error." });
  } finally {
    await prisma.$disconnect();
  }
}
