import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  PlayCircle,
  Download,
  Calendar,
  Target,
} from "lucide-react";
import {
  getStorageItem,
  mockCourses,
  type Enrollment,
  type User,
} from "../lib/mockData";

export function StudentDashboard() {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const user = getStorageItem<User | null>("currentUser", null);
    if (!user || user.role !== "student") {
      navigate("/login");
      return;
    }
    setCurrentUser(user);

    const userEnrollments = getStorageItem<Enrollment[]>("enrollments", []).filter(
      (e) => e.userId === user.id
    );
    setEnrollments(userEnrollments);
  }, [navigate]);

  const enrolledCourses = enrollments.map((enrollment) => ({
    enrollment,
    course: mockCourses.find((c) => c.id === enrollment.courseId)!,
  }));

  const inProgressCourses = enrolledCourses.filter(
    (ec) => ec.enrollment.progress > 0 && ec.enrollment.progress < 100
  );
  const completedCourses = enrolledCourses.filter(
    (ec) => ec.enrollment.progress === 100
  );
  const notStartedCourses = enrolledCourses.filter(
    (ec) => ec.enrollment.progress === 0
  );

  const totalHoursLearned = enrolledCourses.reduce((acc, ec) => {
    const hours = parseInt(ec.course.duration);
    return acc + (hours * ec.enrollment.progress) / 100;
  }, 0);

  const stats = [
    {
      label: "Enrolled Courses",
      value: enrolledCourses.length,
      icon: BookOpen,
      color: "text-blue-500",
    },
    {
      label: "In Progress",
      value: inProgressCourses.length,
      icon: TrendingUp,
      color: "text-orange-500",
    },
    {
      label: "Completed",
      value: completedCourses.length,
      icon: Award,
      color: "text-green-500",
    },
    {
      label: "Hours Learned",
      value: Math.round(totalHoursLearned),
      icon: Clock,
      color: "text-purple-500",
    },
  ];

  const CourseCard = ({ enrollment, course }: any) => (
    <Card
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => navigate(`/courses/${course.id}`)}
    >
      <CardHeader className="p-0">
        <div className="relative">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-40 object-cover rounded-t-lg"
          />
          {enrollment.progress === 100 && (
            <Badge className="absolute top-3 right-3 bg-green-500">Completed</Badge>
          )}
          {enrollment.progress > 0 && enrollment.progress < 100 && (
            <Badge className="absolute top-3 right-3 bg-orange-500">In Progress</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-5">
        <Badge variant="secondary" className="mb-2">
          {course.category}
        </Badge>
        <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
        <div className="flex items-center gap-2 mb-3 text-sm">
          <img
            src={course.instructor.avatar}
            alt={course.instructor.name}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-muted-foreground">{course.instructor.name}</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{enrollment.progress}%</span>
          </div>
          <Progress value={enrollment.progress} />
        </div>
        {enrollment.lastAccessed && (
          <p className="text-xs text-muted-foreground mt-3">
            Last accessed:{" "}
            {new Date(enrollment.lastAccessed).toLocaleDateString()}
          </p>
        )}
        <Button
          className="w-full mt-4"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/learn/${course.id}/l1`);
          }}
        >
          <PlayCircle className="h-4 w-4 mr-2" />
          {enrollment.progress === 0 ? "Start Learning" : "Continue Learning"}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Learning Dashboard</h1>
        <p className="text-muted-foreground">
          Track your progress and continue your learning journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Course Tabs */}
      <Tabs defaultValue="all" className="mb-8">
        <TabsList>
          <TabsTrigger value="all">
            All Courses ({enrolledCourses.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({inProgressCourses.length})
          </TabsTrigger>
          <TabsTrigger value="not-started">
            Not Started ({notStartedCourses.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCourses.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {enrolledCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map(({ enrollment, course }) => (
                <CourseCard
                  key={enrollment.id}
                  enrollment={enrollment}
                  course={course}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">
                  No courses enrolled yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Start learning by enrolling in a course
                </p>
                <Button onClick={() => navigate("/courses")}>Browse Courses</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="in-progress" className="mt-6">
          {inProgressCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map(({ enrollment, course }) => (
                <CourseCard
                  key={enrollment.id}
                  enrollment={enrollment}
                  course={course}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">
                  No courses in progress
                </h3>
                <p className="text-muted-foreground">
                  Start learning from your enrolled courses
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="not-started" className="mt-6">
          {notStartedCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notStartedCourses.map(({ enrollment, course }) => (
                <CourseCard
                  key={enrollment.id}
                  enrollment={enrollment}
                  course={course}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Target className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">
                  All caught up!
                </h3>
                <p className="text-muted-foreground">
                  You've started all your enrolled courses
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          {completedCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCourses.map(({ enrollment, course }) => (
                <Card key={enrollment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    <div className="relative">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-40 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-3 right-3 bg-green-500">
                        Completed
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-5">
                    <Badge variant="secondary" className="mb-2">
                      {course.category}
                    </Badge>
                    <h3 className="font-semibold mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-3 text-sm">
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-muted-foreground">
                        {course.instructor.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Completed on{" "}
                        {enrollment.enrolledAt
                          ? new Date(enrollment.enrolledAt).toLocaleDateString()
                          : "N/A"}
                      </span>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Certificate
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Award className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">
                  No completed courses yet
                </h3>
                <p className="text-muted-foreground">
                  Keep learning to earn your certificates
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Recommended Courses */}
      {enrolledCourses.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">Recommended for You</h2>
              <p className="text-muted-foreground">
                Based on your learning interests
              </p>
            </div>
            <Button variant="outline" onClick={() => navigate("/courses")}>
              View All
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCourses
              .filter(
                (c) => !enrolledCourses.some((ec) => ec.course.id === c.id)
              )
              .slice(0, 3)
              .map((course) => (
                <Card
                  key={course.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/courses/${course.id}`)}
                >
                  <CardHeader className="p-0">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                  </CardHeader>
                  <CardContent className="p-5">
                    <Badge variant="secondary" className="mb-2">
                      {course.category}
                    </Badge>
                    <h3 className="font-semibold mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="flex items-center justify-between mt-4">
                      <div className="text-2xl font-bold">${course.price}</div>
                      <Button>Enroll Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
