import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  UserCheck,
  ShieldAlert,
  BarChart3,
  Activity,
} from "lucide-react";
import { getStorageItem, mockCourses, type User } from "../lib/mockData";

export function AdminPanel() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const user = getStorageItem<User | null>("currentUser", null);
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
    setCurrentUser(user);
  }, [navigate]);

  const stats = [
    {
      label: "Total Users",
      value: "125,430",
      icon: Users,
      color: "text-blue-500",
      change: "+12.5%",
    },
    {
      label: "Total Courses",
      value: "1,234",
      icon: BookOpen,
      color: "text-green-500",
      change: "+8.2%",
    },
    {
      label: "Total Revenue",
      value: "$2.4M",
      icon: DollarSign,
      color: "text-purple-500",
      change: "+15.3%",
    },
    {
      label: "Active Enrollments",
      value: "45,230",
      icon: TrendingUp,
      color: "text-orange-500",
      change: "+10.1%",
    },
  ];

  const mockUsers = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "student",
      status: "active",
      joined: "2026-01-15",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      role: "instructor",
      status: "active",
      joined: "2025-11-20",
    },
    {
      id: "3",
      name: "Mike Wilson",
      email: "mike@example.com",
      role: "student",
      status: "active",
      joined: "2026-02-10",
    },
  ];

  const mockPayments = [
    {
      id: "1",
      user: "John Doe",
      course: "Web Development Bootcamp",
      amount: 89.99,
      date: "2026-03-08",
      status: "completed",
    },
    {
      id: "2",
      user: "Jane Smith",
      course: "Data Science A-Z",
      amount: 99.99,
      date: "2026-03-07",
      status: "completed",
    },
    {
      id: "3",
      user: "Alex Kim",
      course: "UI/UX Design",
      amount: 79.99,
      date: "2026-03-06",
      status: "pending",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
        <p className="text-muted-foreground">
          Manage platform users, courses, and analytics
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <Badge variant="secondary" className="text-green-600">
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">User Management</h3>
                <Button>Add New User</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={user.status === "active" ? "default" : "secondary"}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.joined}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Course Management</h3>
                <Button>Add New Course</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Instructor</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCourses.slice(0, 5).map((course) => (
                    <TableRow key={course.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium line-clamp-1">{course.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {course.category}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{course.instructor.name}</TableCell>
                      <TableCell>{course.students.toLocaleString()}</TableCell>
                      <TableCell>${course.price}</TableCell>
                      <TableCell>{course.rating} ⭐</TableCell>
                      <TableCell>
                        <Badge>Published</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="mt-6">
          <Card>
            <CardHeader>
              <h3 className="font-semibold">Payment Transactions</h3>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-mono">#{payment.id.padStart(6, '0')}</TableCell>
                      <TableCell>{payment.user}</TableCell>
                      <TableCell>{payment.course}</TableCell>
                      <TableCell className="font-medium">${payment.amount}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            payment.status === "completed" ? "default" : "secondary"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3 className="font-semibold flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Revenue Analytics
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Today</span>
                    <span className="text-2xl font-bold">$8,450</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">This Week</span>
                    <span className="text-xl">$42,890</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">This Month</span>
                    <span className="text-xl">$186,540</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Lifetime</span>
                    <span className="text-xl">$2.4M</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Platform Activity
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Active Users (24h)</span>
                    <span className="text-2xl font-bold">12,842</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">New Enrollments (24h)</span>
                    <span className="text-xl">234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Course Completions</span>
                    <span className="text-xl">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Avg. Session Time</span>
                    <span className="text-xl">42 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  User Distribution
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Students</span>
                    <span className="text-xl">115,340 (92%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Instructors</span>
                    <span className="text-xl">9,850 (7.8%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Admins</span>
                    <span className="text-xl">240 (0.2%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5" />
                  System Health
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Server Status</span>
                    <Badge className="bg-green-500">Operational</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Database</span>
                    <Badge className="bg-green-500">Healthy</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">API Response</span>
                    <span className="text-xl">124ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Uptime</span>
                    <span className="text-xl">99.9%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
