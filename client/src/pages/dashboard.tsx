import { useState } from "react";
import { useCourses, useCreateCourse, useDeleteCourse } from "@/hooks/use-courses";
import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { Plus, BookOpen, Trash2, ArrowRight, Loader2 } from "lucide-react";
import { format } from "date-fns";
import * as Dialog from "@radix-ui/react-dialog";

export function Dashboard() {
  const { data: courses, isLoading } = useCourses();
  const createCourse = useCreateCourse();
  const deleteCourse = useDeleteCourse();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createCourse.mutateAsync({ name });
    setName("");
    setIsOpen(false);
  };

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-12">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Your Courses</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage your study materials and AI-summarized notes.</p>
        </div>
        
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
          <Dialog.Trigger asChild>
            <button className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0 active:shadow-md outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
              <Plus className="w-5 h-5 mr-2" />
              New Course
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-md translate-x-[-50%] translate-y-[-50%] bg-card p-6 sm:p-8 shadow-2xl sm:rounded-3xl border border-border/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
              <Dialog.Title className="text-2xl font-display font-semibold mb-2">Create a new course</Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                Give your course a descriptive name to start organizing your study notes.
              </Dialog.Description>
              <form onSubmit={handleCreate} className="space-y-5">
                <input
                  autoFocus
                  placeholder="e.g. Introduction to Psychology"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border/80 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                />
                <div className="flex justify-end gap-3 pt-3">
                  <Dialog.Close asChild>
                    <button type="button" className="px-5 py-2.5 rounded-xl font-medium hover:bg-secondary text-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
                      Cancel
                    </button>
                  </Dialog.Close>
                  <button 
                    type="submit" 
                    disabled={createCourse.isPending || !name.trim()}
                    className="inline-flex items-center px-6 py-2.5 rounded-xl font-medium bg-primary text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
                  >
                    {createCourse.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Create Course
                  </button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-32">
          <Loader2 className="w-10 h-10 animate-spin text-primary/40" />
        </div>
      ) : !courses?.length ? (
        <div className="text-center py-28 px-6 border-2 border-dashed border-border rounded-[2rem] bg-secondary/20">
          <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-border/50">
            <BookOpen className="w-10 h-10 text-muted-foreground/60" />
          </div>
          <h3 className="text-2xl font-display font-semibold mb-3">No courses yet</h3>
          <p className="text-muted-foreground max-w-sm mx-auto text-lg">Create your first course to start adding and summarizing your study notes.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <Link key={course.id} href={`/courses/${course.id}`} className="group outline-none">
              <div className="relative bg-card border border-border/60 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:border-border hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden group-focus-visible:ring-4 group-focus-visible:ring-primary/20">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex justify-between items-start mb-4">
                  <h2 className="font-display text-2xl font-semibold text-foreground group-hover:text-primary transition-colors leading-tight pr-4">
                    {course.name}
                  </h2>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      if (confirm("Delete this course and all its notes?")) deleteCourse.mutate(course.id);
                    }}
                    className="text-muted-foreground/40 hover:text-destructive transition-colors p-2 -mr-2 -mt-2 rounded-full hover:bg-destructive/10 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-destructive/50"
                    title="Delete course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="mt-auto pt-8 flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-md">
                    {format(new Date(course.createdAt), 'MMM d, yyyy')}
                  </span>
                  <span className="inline-flex items-center text-sm font-semibold text-primary opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    View Notes <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
