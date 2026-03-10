import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Star, Clock, Users, BookOpen, TrendingUp, Award, Globe } from "lucide-react";
import { mockCourses } from "../lib/mockData";
import { motion, useInView, useSpring, useTransform } from "motion/react";
import { useRef, useEffect, useState } from "react";

function AnimatedStat({ value, label, icon: Icon }: { value: string; label: string; icon: any }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Parse number and suffix
  const match = value.match(/^(\d+)(.*)$/);
  const targetNumber = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;

  const [hasStarted, setHasStarted] = useState(false);

  const springValue = useSpring(0, {
    bounce: 0,
    duration: 2000,
  });

  const displayValue = useTransform(springValue, (current) => {
    return Math.floor(current).toString();
  });

  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
      springValue.set(targetNumber);
    }
  }, [isInView, hasStarted, springValue, targetNumber]);

  return (
    <div ref={ref} className="text-center flex flex-col items-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
      >
        <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
      </motion.div>
      <div className="text-2xl md:text-3xl font-bold mb-1 flex items-center justify-center">
        {targetNumber > 0 ? <motion.span>{displayValue}</motion.span> : <span>{value}</span>}
        <span>{suffix}</span>
      </div>
      <div className="text-xs md:text-sm text-muted-foreground flex flex-wrap items-center justify-center text-center">
        {label.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.1, delay: 0.5 + index * 0.05 }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();
  const featuredCourses = mockCourses.filter((course) => course.isFeatured);
  const popularCourses = mockCourses.slice(0, 6);

  const categories = [
    { name: "Development", icon: "💻", count: 1234 },
    { name: "Business", icon: "💼", count: 856 },
    { name: "Design", icon: "🎨", count: 743 },
    { name: "Marketing", icon: "📈", count: 621 },
    { name: "Photography", icon: "📷", count: 432 },
    { name: "Music", icon: "🎵", count: 389 },
    { name: "Health & Fitness", icon: "💪", count: 512 },
    { name: "Data Science", icon: "📊", count: 678 },
  ];

  const stats = [
    { label: "Active Students", value: "500K+", icon: Users },
    { label: "Expert Instructors", value: "10K+", icon: Award },
    { label: "Online Courses", value: "50K+", icon: BookOpen },
    { label: "Countries", value: "120+", icon: Globe },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-primary/10 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">🎓 Learn from the best</Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Unlock Your Potential with
                <span className="text-primary"> Online Learning</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Join millions of learners worldwide. Get access to high-quality courses from
                expert instructors and advance your career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => navigate("/courses")}>
                  Explore Courses
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/signup")}>
                  Start Learning Free
                </Button>
              </div>
              <div className="flex items-center gap-8 mt-8">
                <div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">4.8/5 from 50K+ reviews</p>
                </div>
              </div>
            </div>
            <div className="relative hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1771408427146-09be9a1d4535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBvbmxpbmV8ZW58MXx8fHwxNzczMTUyNDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Student learning online"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <AnimatedStat key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Courses</h2>
              <p className="text-muted-foreground">Hand-picked courses to help you excel</p>
            </div>
            <Button variant="outline" onClick={() => navigate("/courses")}>
              View All
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <Card
                key={course.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`/courses/${course.id}`)}
              >
                <CardHeader className="p-0">
                  <div className="relative">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary">Featured</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-5">
                  <Badge variant="secondary" className="mb-2">
                    {course.category}
                  </Badge>
                  <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-muted-foreground">{course.instructor.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                      <span>({course.reviewCount.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                    <BookOpen className="h-4 w-4 ml-2" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="text-2xl font-bold">${course.price}</div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Explore Categories</h2>
            <p className="text-muted-foreground">Discover courses in your area of interest</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate("/courses")}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} courses</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Most Popular Courses</h2>
              <p className="text-muted-foreground">Learn from trending courses</p>
            </div>
            <Button variant="outline" onClick={() => navigate("/courses")}>
              View All
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCourses.map((course) => (
              <Card
                key={course.id}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`/courses/${course.id}`)}
              >
                <CardHeader className="p-0">
                  <div className="relative">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-3 left-3" variant="secondary">
                      {course.level}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-5">
                  <Badge variant="secondary" className="mb-2">
                    {course.category}
                  </Badge>
                  <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-muted-foreground">{course.instructor.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span>Popular</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="text-2xl font-bold">${course.price}</div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students already learning on AcademyLearn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate("/signup")}>
              Get Started for Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => navigate("/courses")}
            >
              Browse Courses
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
