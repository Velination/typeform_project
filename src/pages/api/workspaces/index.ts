// pages/api/workspaces.ts

import { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Workspace name is required" });
    }

    try {
      const workspace = await prisma.workspace.create({
        data: { name },
      });

      // Return the newly created workspace with ISO date
      return res.status(200).json({
        ...workspace,
        createdAt: workspace.createdAt.toISOString(),
      });
    } catch (error) {
      console.error("Error creating workspace:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  } else if (req.method === "GET") {
    try {
      const workspaces = await prisma.workspace.findMany({
        orderBy: { createdAt: "desc" },
      });

      const formatted = workspaces.map(ws => ({
        ...ws,
        createdAt: ws.createdAt.toISOString(),
      }));

      return res.status(200).json(formatted);
    } catch (error) {
      console.error("Error fetching workspaces:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  } else {
    return res.status(405).json({ error: "Method not allowed" });
  }
}
