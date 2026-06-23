import { User, Course, Assignment, Grade, Notification, Announcement } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'student1@vit.ac.in',
    role: 'student',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'student2@vit.ac.in',
    role: 'student',
  },
  {
    id: '3',
    name: 'Dr. Robert Johnson',
    email: 'teacher1@university.edu',
    role: 'teacher',
  },
  {
    id: '4',
    name: 'Prof. Sarah Williams',
    email: 'teacher2@university.edu',
    role: 'teacher',
  },
];

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced Mathematics',
    description: 'Advanced mathematical concepts and problem-solving techniques',
    instructor: 'Dr. Robert Johnson',
    progress: 75,
    materials: [
      {
        id: '1',
        title: 'Calculus Fundamentals',
        type: 'pdf',
        url: '#',
        uploadedAt: '2024-01-15',
      },
      {
        id: '2',
        title: 'Linear Algebra Lecture',
        type: 'video',
        url: '#',
        uploadedAt: '2024-01-20',
      },
    ],
    students: ['1', '2'],
  },
  {
    id: '2',
    title: 'Computer Science Principles',
    description: 'Introduction to computer science and programming',
    instructor: 'Prof. Sarah Williams',
    progress: 60,
    materials: [
      {
        id: '3',
        title: 'Programming Basics',
        type: 'ppt',
        url: '#',
        uploadedAt: '2024-01-10',
      },
    ],
    students: ['1', '2'],
  },
  {
    id: '3',
    title: 'Physics for Engineers',
    description: 'Fundamental physics concepts for engineering students',
    instructor: 'Dr. Robert Johnson',
    progress: 45,
    materials: [],
    students: ['1'],
  },
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Calculus Problem Set 1',
    description: 'Complete problems 1-10 from Chapter 2',
    courseId: '1',
    courseName: 'Advanced Mathematics',
    deadline: '2024-02-15',
    status: 'submitted',
    submittedAt: '2024-02-10',
    grade: 85,
    feedback: 'Excellent work! Good understanding of derivatives.',
  },
  {
    id: '2',
    title: 'Programming Project',
    description: 'Create a simple calculator application',
    courseId: '2',
    courseName: 'Computer Science Principles',
    deadline: '2024-02-20',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Physics Lab Report',
    description: 'Write a report on the pendulum experiment',
    courseId: '3',
    courseName: 'Physics for Engineers',
    deadline: '2024-02-25',
    status: 'graded',
    submittedAt: '2024-02-18',
    grade: 92,
    feedback: 'Very detailed analysis. Well done!',
  },
];

// Mock Grades
export const mockGrades: Grade[] = [
  {
    id: '1',
    assignmentId: '1',
    assignmentTitle: 'Calculus Problem Set 1',
    courseId: '1',
    courseName: 'Advanced Mathematics',
    grade: 85,
    maxGrade: 100,
    feedback: 'Excellent work! Good understanding of derivatives.',
    gradedAt: '2024-02-12',
  },
  {
    id: '2',
    assignmentId: '3',
    assignmentTitle: 'Physics Lab Report',
    courseId: '3',
    courseName: 'Physics for Engineers',
    grade: 92,
    maxGrade: 100,
    feedback: 'Very detailed analysis. Well done!',
    gradedAt: '2024-02-20',
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Assignment Posted',
    message: 'Calculus Problem Set 2 has been posted. Due date: March 1st.',
    type: 'assignment',
    courseId: '1',
    courseName: 'Advanced Mathematics',
    createdAt: '2024-02-14',
    read: false,
  },
  {
    id: '2',
    title: 'Grade Posted',
    message: 'Your grade for Physics Lab Report has been posted.',
    type: 'grade',
    courseId: '3',
    courseName: 'Physics for Engineers',
    createdAt: '2024-02-20',
    read: false,
  },
  {
    id: '3',
    title: 'Course Announcement',
    message: 'Next week\'s lecture will be moved to Room 201.',
    type: 'announcement',
    courseId: '1',
    courseName: 'Advanced Mathematics',
    createdAt: '2024-02-13',
    read: true,
  },
];

// Mock Announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Course Schedule Update',
    message: 'Due to the upcoming holiday, next week\'s lectures will be rescheduled. Please check the updated schedule.',
    courseId: '1',
    courseName: 'Advanced Mathematics',
    createdAt: '2024-02-14',
  },
  {
    id: '2',
    title: 'Office Hours Change',
    message: 'My office hours have been changed to Tuesday and Thursday 2-4 PM.',
    courseId: '2',
    courseName: 'Computer Science Principles',
    createdAt: '2024-02-12',
  },
];

// Authentication helper
export const authenticateUser = (email: string, password: string, role: 'student' | 'teacher'): User | null => {
  console.log('authenticateUser called with:', { email, password, role });
  console.log('Available users:', mockUsers);
  
  const user = mockUsers.find(u => u.email === email && u.role === role);
  console.log('Found user:', user);
  
  // Simple password check (in real app, this would be hashed)
  if (user && password === 'password123') {
    console.log('Password check passed, returning user');
    return user;
  }
  
  console.log('Authentication failed - user not found or password incorrect');
  return null;
};

// Get user data
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

// Get courses for user
export const getCoursesForUser = (userId: string, role: 'student' | 'teacher'): Course[] => {
  if (role === 'student') {
    return mockCourses.filter(course => course.students?.includes(userId));
  } else {
    return mockCourses.filter(course => course.instructor === getUserById(userId)?.name);
  }
};

// Get assignments for user
export const getAssignmentsForUser = (userId: string, role: 'student' | 'teacher'): Assignment[] => {
  if (role === 'student') {
    return mockAssignments.filter(assignment => 
      mockCourses.find(course => 
        course.id === assignment.courseId && course.students?.includes(userId)
      )
    );
  } else {
    return mockAssignments.filter(assignment => 
      mockCourses.find(course => 
        course.id === assignment.courseId && course.instructor === getUserById(userId)?.name
      )
    );
  }
};

// Get grades for user
export const getGradesForUser = (userId: string): Grade[] => {
  const userCourses = getCoursesForUser(userId, 'student').map(course => course.id);
  return mockGrades.filter(grade => userCourses.includes(grade.courseId));
};

// Get notifications for user
export const getNotificationsForUser = (userId: string): Notification[] => {
  const userCourses = getCoursesForUser(userId, 'student').map(course => course.id);
  return mockNotifications.filter(notification => 
    !notification.courseId || userCourses.includes(notification.courseId)
  );
};
