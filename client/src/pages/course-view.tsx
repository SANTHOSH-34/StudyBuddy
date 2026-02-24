import { useState } from "react";
import { useRoute, Link } from "wouter";
import { useCourses } from "@/hooks/use-courses";
import { useNotes, useCreateNote, useDeleteNote, useSummarizeNote } from "@/hooks/use-notes";
import { Layout } from "@/components/Layout";
import { ArrowLeft, Plus, Trash2, Sparkles, Loader2, FileText, Calendar, BookOpen } from "lucide-react";
import { format } from "date-fns";
import * as Dialog from "@radix-ui/react-dialog";

export function CourseView() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id ? parseInt(params.id) : 0;
  
  const { data: courses } = useCourses();
  const course = courses?.find(c => c.id === courseId);
  
  const { data: notes, isLoading } = useNotes(courseId);
  const createNote = useCreateNote();
  
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    await createNote.mutateAsync({ courseId, data: { title, body } });
    setTitle("");
    setBody("");
    setIsOpen(false);
  };

  if (!courseId) return <Layout><div className="py-20 text-center text-muted-foreground">Invalid course context.</div></Layout>;

  return (
    <Layout>
      <div className="mb-10">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded px-1 -ml-1">
          <ArrowLeft className="w-4 h-4 ml-0 mr-1.5" /> Back to Dashboard
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              Course Materials
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              {course?.name || "Loading..."}
            </h1>
          </div>
          
          <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger asChild>
              <button className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0 active:shadow-md outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
                <Plus className="w-5 h-5 mr-2" />
                Add Note
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
              <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] bg-card p-6 sm:p-10 shadow-2xl sm:rounded-[2rem] border border-border/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
                <Dialog.Title className="text-3xl font-display font-bold mb-3">Add a new note</Dialog.Title>
                <Dialog.Description className="text-muted-foreground text-lg mb-8">
                  Paste your lecture notes, transcripts, or reading materials here.
                </Dialog.Description>
                <form onSubmit={handleCreate} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground/80 ml-1">Title</label>
                    <input
                      autoFocus
                      placeholder="e.g. Chapter 1: Introduction to Concepts"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border/80 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground/80 ml-1">Note Content</label>
                    <textarea
                      placeholder="Type or paste your notes here... The AI works best with structured text."
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      rows={8}
                      className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border/80 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 resize-none font-sans leading-relaxed"
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-6 border-t border-border/40">
                    <Dialog.Close asChild>
                      <button type="button" className="px-5 py-2.5 rounded-xl font-medium hover:bg-secondary text-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
                        Cancel
                      </button>
                    </Dialog.Close>
                    <button 
                      type="submit" 
                      disabled={createNote.isPending || !title.trim() || !body.trim()}
                      className="inline-flex items-center px-6 py-2.5 rounded-xl font-medium bg-primary text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
                    >
                      {createNote.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      Save Note
                    </button>
                  </div>
                </form>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-32">
          <Loader2 className="w-10 h-10 animate-spin text-primary/40" />
        </div>
      ) : !notes?.length ? (
        <div className="text-center py-28 px-6 border-2 border-dashed border-border rounded-[2rem] bg-secondary/20">
          <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-border/50">
            <FileText className="w-10 h-10 text-muted-foreground/60" />
          </div>
          <h3 className="text-2xl font-display font-semibold mb-3">No notes here yet</h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">You haven't added any notes to this course. Add some content to let the AI summarize it for you.</p>
          <button onClick={() => setIsOpen(true)} className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-background border border-border shadow-sm hover:shadow hover:border-primary/30 transition-all text-foreground">
            <Plus className="w-5 h-5 mr-2 text-primary" />
            Add your first note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {notes.map(note => (
            <NoteCard key={note.id} note={note} courseId={courseId} />
          ))}
        </div>
      )}
    </Layout>
  );
}

function NoteCard({ note, courseId }: { note: any, courseId: number }) {
  const deleteNote = useDeleteNote();
  const summarizeNote = useSummarizeNote();
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = async () => {
    try {
      const res = await summarizeNote.mutateAsync(note.id);
      setSummary(res.summary);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="bg-card border border-border/60 rounded-[1.5rem] p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      <div className="flex justify-between items-start mb-6">
        <div className="pr-4">
          <h3 className="font-display text-2xl font-semibold leading-tight mb-3 text-foreground">{note.title}</h3>
          <div className="flex items-center text-sm text-muted-foreground font-medium bg-secondary/50 w-fit px-3 py-1 rounded-md">
            <Calendar className="w-4 h-4 mr-1.5 opacity-70" />
            {format(new Date(note.createdAt), 'MMMM d, yyyy')}
          </div>
        </div>
        <button 
          onClick={() => {
            if (confirm("Delete this note entirely?")) deleteNote.mutate({ id: note.id, courseId });
          }}
          className="text-muted-foreground/40 hover:text-destructive transition-colors p-2.5 -mr-2 -mt-2 rounded-full hover:bg-destructive/10 opacity-0 group-hover:opacity-100 outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-destructive/50"
          title="Delete note"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      
      <div className="text-muted-foreground whitespace-pre-wrap flex-grow text-base leading-relaxed mb-8 bg-secondary/30 p-5 rounded-2xl max-h-64 overflow-y-auto subtle-scrollbar border border-border/40 font-sans">
        {note.body}
      </div>
      
      <div className="mt-auto">
        {!summary ? (
           <button 
             onClick={handleSummarize} 
             disabled={summarizeNote.isPending}
             className="w-full inline-flex justify-center items-center px-4 py-3.5 rounded-xl font-semibold bg-secondary/60 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn border border-transparent hover:border-primary/20 hover:shadow-lg hover:shadow-primary/20 outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
           >
             {summarizeNote.isPending ? (
               <Loader2 className="w-5 h-5 animate-spin mr-2.5 opacity-70" />
             ) : (
               <Sparkles className="w-5 h-5 mr-2.5 text-primary group-hover/btn:text-primary-foreground transition-colors" />
             )}
             {summarizeNote.isPending ? "Analyzing content..." : "Generate AI Summary"}
           </button>
        ) : (
           <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-2xl text-base border border-primary/20 shadow-inner animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-3">
               <div className="flex items-center gap-2.5 font-bold text-primary">
                 <Sparkles className="w-5 h-5" />
                 AI Summary
               </div>
               <button 
                 onClick={() => setSummary(null)} 
                 className="text-sm text-primary/60 hover:text-primary font-semibold transition-colors px-2 py-1 rounded hover:bg-primary/10"
               >
                 Dismiss
               </button>
             </div>
             <div className="text-foreground leading-relaxed font-medium">
               {summary}
             </div>
           </div>
        )}
      </div>
    </div>
  );
}
