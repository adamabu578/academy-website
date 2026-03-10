import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
  Download,
  FileText,
  MessageSquare,
  BookOpen,
  Menu,
} from "lucide-react";
import {
  mockCourses,
  mockLessons,
  getStorageItem,
  setStorageItem,
  type Enrollment,
} from "../lib/mockData";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";

export function LearningInterface() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(mockCourses.find((c) => c.id === courseId));
  const [lessons] = useState(mockLessons.filter((l) => l.courseId === courseId));
  const [currentLesson, setCurrentLesson] = useState(
    lessons.find((l) => l.id === lessonId) || lessons[0]
  );
  const [comment, setComment] = useState("");
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);

  useEffect(() => {
    if (!course) {
      navigate("/courses");
      return;
    }

    const enrollments = getStorageItem<Enrollment[]>("enrollments", []);
    const userEnrollment = enrollments.find((e) => e.courseId === course.id);
    
    if (!userEnrollment) {
      toast.error("You need to enroll in this course first");
      navigate(`/courses/${course.id}`);
      return;
    }

    setEnrollment(userEnrollment);
    
    // Load completed lessons from localStorage
    const completed = getStorageItem<string[]>(`completed_${courseId}`, []);
    setCompletedLessons(completed);
  }, [course, courseId, navigate]);

  const handleMarkComplete = () => {
    if (!currentLesson || !enrollment) return;

    const newCompleted = [...completedLessons, currentLesson.id];
    setCompletedLessons(newCompleted);
    setStorageItem(`completed_${courseId}`, newCompleted);

    // Update enrollment progress
    const progress = Math.round((newCompleted.length / lessons.length) * 100);
    const enrollments = getStorageItem<Enrollment[]>("enrollments", []);
    const updatedEnrollments = enrollments.map((e) =>
      e.id === enrollment.id ? { ...e, progress, lastAccessed: new Date().toISOString() } : e
    );
    setStorageItem("enrollments", updatedEnrollments);
    setEnrollment({ ...enrollment, progress });

    toast.success("Lesson marked as complete!");

    // Auto-advance to next lesson
    const currentIndex = lessons.findIndex((l) => l.id === currentLesson.id);
    if (currentIndex < lessons.length - 1) {
      const nextLesson = lessons[currentIndex + 1];
      setCurrentLesson(nextLesson);
      navigate(`/learn/${courseId}/${nextLesson.id}`);
    }
  };

  const handlePrevious = () => {
    const currentIndex = lessons.findIndex((l) => l.id === currentLesson?.id);
    if (currentIndex > 0) {
      const prevLesson = lessons[currentIndex - 1];
      setCurrentLesson(prevLesson);
      navigate(`/learn/${courseId}/${prevLesson.id}`);
    }
  };

  const handleNext = () => {
    const currentIndex = lessons.findIndex((l) => l.id === currentLesson?.id);
    if (currentIndex < lessons.length - 1) {
      const nextLesson = lessons[currentIndex + 1];
      setCurrentLesson(nextLesson);
      navigate(`/learn/${courseId}/${nextLesson.id}`);
    }
  };

  const handlePostComment = () => {
    if (!comment.trim()) return;
    toast.success("Comment posted successfully!");
    setComment("");
  };

  const currentIndex = lessons.findIndex((l) => l.id === currentLesson?.id);
  const isCompleted = currentLesson ? completedLessons.includes(currentLesson.id) : false;

  const LessonList = () => (
    <div className="space-y-2">
      {lessons.map((lesson, index) => {
        const completed = completedLessons.includes(lesson.id);
        const isCurrent = lesson.id === currentLesson?.id;
        return (
          <div
            key={lesson.id}
            className={`flex items-start gap-3 p-3 rounded-md cursor-pointer transition-colors ${
              isCurrent ? "bg-primary/10 border-l-4 border-primary" : "hover:bg-muted"
            }`}
            onClick={() => {
              setCurrentLesson(lesson);
              navigate(`/learn/${courseId}/${lesson.id}`);
            }}
          >
            <div className="shrink-0 mt-1">
              {completed ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <div className="h-5 w-5 rounded-full border-2 flex items-center justify-center text-xs">
                  {index + 1}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-medium text-sm ${isCurrent ? "text-primary" : ""}`}>
                {lesson.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <PlayCircle className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                {lesson.resources && (
                  <Download className="h-3 w-3 text-muted-foreground ml-2" />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (!course || !currentLesson) {
    return null;
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:block w-80 border-r bg-muted/30 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(`/courses/${courseId}`)}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h2 className="font-semibold text-sm line-clamp-2">{course.title}</h2>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Course Progress</span>
              <span className="font-semibold">{enrollment?.progress || 0}%</span>
            </div>
            <Progress value={enrollment?.progress || 0} />
            <p className="text-xs text-muted-foreground mt-2">
              {completedLessons.length} of {lessons.length} lessons completed
            </p>
          </div>

          <Separator className="mb-4" />

          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Course Content
            </h3>
            <LessonList />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden border-b p-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => navigate(`/courses/${courseId}`)}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h2 className="font-semibold text-sm line-clamp-1 flex-1 px-2">{course.title}</h2>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Course Content</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Course Progress</span>
                    <span className="font-semibold">{enrollment?.progress || 0}%</span>
                  </div>
                  <Progress value={enrollment?.progress || 0} />
                  <p className="text-xs text-muted-foreground mt-2">
                    {completedLessons.length} of {lessons.length} lessons completed
                  </p>
                </div>
                <LessonList />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Video Player */}
        <div className="bg-black aspect-video max-h-[60vh]">
          <iframe
            className="w-full h-full"
            src={currentLesson.videoUrl}
            title={currentLesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Lesson Info */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-2">{currentLesson.title}</h1>
                <p className="text-muted-foreground">{currentLesson.description}</p>
              </div>
              {!isCompleted && (
                <Button onClick={handleMarkComplete}>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark Complete
                </Button>
              )}
              {isCompleted && (
                <Badge className="bg-green-500">
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                  Completed
                </Badge>
              )}
            </div>

            <Tabs defaultValue="notes" className="mt-6">
              <TabsList>
                <TabsTrigger value="notes">
                  <FileText className="h-4 w-4 mr-2" />
                  Notes
                </TabsTrigger>
                <TabsTrigger value="resources">
                  <Download className="h-4 w-4 mr-2" />
                  Resources
                </TabsTrigger>
                <TabsTrigger value="discussion">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Discussion
                </TabsTrigger>
              </TabsList>

              <TabsContent value="notes" className="mt-4">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Lesson Notes</h3>
                  </CardHeader>
                  <CardContent>
                    {currentLesson.notes ? (
                      <p className="text-muted-foreground leading-relaxed">
                        {currentLesson.notes}
                      </p>
                    ) : (
                      <p className="text-muted-foreground">No notes available for this lesson.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="resources" className="mt-4">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Downloadable Resources</h3>
                  </CardHeader>
                  <CardContent>
                    {currentLesson.resources && currentLesson.resources.length > 0 ? (
                      <div className="space-y-3">
                        {currentLesson.resources.map((resource, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded-md hover:bg-muted cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-primary" />
                              <div>
                                <p className="font-medium">{resource.name}</p>
                                <p className="text-sm text-muted-foreground uppercase">
                                  {resource.type}
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">
                        No downloadable resources for this lesson.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="discussion" className="mt-4">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Lesson Discussion</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Textarea
                        placeholder="Ask a question or share your thoughts..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={3}
                      />
                      <Button className="mt-2" onClick={handlePostComment}>
                        Post Comment
                      </Button>
                    </div>
                    <Separator />
                    <div className="text-center py-8 text-muted-foreground">
                      <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No comments yet. Be the first to start the discussion!</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous Lesson
              </Button>
              <div className="text-sm text-muted-foreground">
                Lesson {currentIndex + 1} of {lessons.length}
              </div>
              <Button onClick={handleNext} disabled={currentIndex === lessons.length - 1}>
                Next Lesson
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
