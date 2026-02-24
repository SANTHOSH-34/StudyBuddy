import { db } from "./db";
import {
  courses,
  notes,
  type CreateCourseRequest,
  type UpdateCourseRequest,
  type CreateNoteRequest,
  type UpdateNoteRequest,
  type CourseResponse,
  type NoteResponse
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getCourses(): Promise<CourseResponse[]>;
  getCourse(id: number): Promise<CourseResponse | undefined>;
  createCourse(course: CreateCourseRequest): Promise<CourseResponse>;
  updateCourse(id: number, updates: UpdateCourseRequest): Promise<CourseResponse>;
  deleteCourse(id: number): Promise<void>;

  getNotesByCourse(courseId: number): Promise<NoteResponse[]>;
  getNote(id: number): Promise<NoteResponse | undefined>;
  createNote(note: CreateNoteRequest): Promise<NoteResponse>;
  updateNote(id: number, updates: UpdateNoteRequest): Promise<NoteResponse>;
  deleteNote(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getCourses(): Promise<CourseResponse[]> {
    return await db.select().from(courses);
  }

  async getCourse(id: number): Promise<CourseResponse | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async createCourse(course: CreateCourseRequest): Promise<CourseResponse> {
    const [created] = await db.insert(courses).values(course).returning();
    return created;
  }

  async updateCourse(id: number, updates: UpdateCourseRequest): Promise<CourseResponse> {
    const [updated] = await db.update(courses)
      .set(updates)
      .where(eq(courses.id, id))
      .returning();
    return updated;
  }

  async deleteCourse(id: number): Promise<void> {
    await db.delete(courses).where(eq(courses.id, id));
  }

  async getNotesByCourse(courseId: number): Promise<NoteResponse[]> {
    return await db.select().from(notes).where(eq(notes.courseId, courseId));
  }

  async getNote(id: number): Promise<NoteResponse | undefined> {
    const [note] = await db.select().from(notes).where(eq(notes.id, id));
    return note;
  }

  async createNote(note: CreateNoteRequest): Promise<NoteResponse> {
    const [created] = await db.insert(notes).values(note).returning();
    return created;
  }

  async updateNote(id: number, updates: UpdateNoteRequest): Promise<NoteResponse> {
    const [updated] = await db.update(notes)
      .set(updates)
      .where(eq(notes.id, id))
      .returning();
    return updated;
  }

  async deleteNote(id: number): Promise<void> {
    await db.delete(notes).where(eq(notes.id, id));
  }
}

export const storage = new DatabaseStorage();
