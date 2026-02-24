import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.courses.list.path, async (_req, res) => {
    const courses = await storage.getCourses();
    res.json(courses);
  });

  app.post(api.courses.create.path, async (req, res) => {
    try {
      const input = api.courses.create.input.parse(req.body);
      const course = await storage.createCourse(input);
      res.status(201).json(course);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.courses.delete.path, async (req, res) => {
    await storage.deleteCourse(Number(req.params.id));
    res.status(204).send();
  });

  app.put(api.courses.update.path, async (req, res) => {
    try {
      const input = api.courses.update.input.parse(req.body);
      const updated = await storage.updateCourse(Number(req.params.id), input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.notes.listByCourse.path, async (req, res) => {
    const notes = await storage.getNotesByCourse(Number(req.params.courseId));
    res.json(notes);
  });

  app.post(api.notes.create.path, async (req, res) => {
    try {
      // Coerce courseId from path string
      const bodySchema = api.notes.create.input.extend({
        courseId: z.coerce.number()
      });
      const input = bodySchema.parse({ ...req.body, courseId: req.params.courseId });
      const note = await storage.createNote(input);
      res.status(201).json(note);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.notes.update.path, async (req, res) => {
    try {
      const input = api.notes.update.input.parse(req.body);
      const updated = await storage.updateNote(Number(req.params.id), input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.notes.delete.path, async (req, res) => {
    await storage.deleteNote(Number(req.params.id));
    res.status(204).send();
  });

  app.post(api.notes.summarize.path, async (req, res) => {
    const note = await storage.getNote(Number(req.params.id));
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: "Summarize the following notes concisely." },
          { role: "user", content: note.body }
        ],
      });
      const summary = response.choices[0]?.message?.content || "No summary available.";
      res.json({ summary });
    } catch (err) {
      console.error("Summarization error:", err);
      res.status(500).json({ message: "Failed to summarize note" });
    }
  });

  // Seed data
  const courses = await storage.getCourses();
  if (courses.length === 0) {
    const defaultCourse = await storage.createCourse({ name: "Computer Science 101" });
    await storage.createNote({
      courseId: defaultCourse.id,
      title: "Introduction to CS",
      body: "Computer science is the study of computation, automation, and information. CS spans theoretical disciplines to practical disciplines."
    });
    await storage.createNote({
      courseId: defaultCourse.id,
      title: "Data Structures",
      body: "A data structure is a data organization, management, and storage format that is usually chosen for efficient access to data."
    });
  }

  return httpServer;
}
