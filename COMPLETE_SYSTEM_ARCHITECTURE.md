# Complete Full Stack System Architecture

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                │
│  React 19 + TypeScript + Tailwind CSS                               │
│  ├── Dashboard          ├── Student Management  ├── Attendance      │
│  ├── Timetable          ├── Assignments        ├── Fees             │
│  ├── Placement          ├── AI Assistant       ├── Events           │
└─────────────────────────────────────────────────────────────────────┘
                              ↓ REST API ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER                                │
│  Spring Boot 3.2 + Spring Security + JWT                            │
│  ├── Request Validation     ├── Authentication   ├── CORS Handling  │
│  ├── Rate Limiting          ├── Request Logging  ├── Error Handling │
└─────────────────────────────────────────────────────────────────────┘
                              ↓ HTTP ↓
┌─────────────────────────────────────────────────────────────────────┐
│                 APPLICATION LAYER                                   │
│  Controllers → Services → Repositories                              │
│  ├── StudentController        ├── StudentService      ├── Algorithms│
│  ├── AttendanceController     ├── AttendanceService   ├── DSA       │
│  ├── AssignmentController     ├── AssignmentService   ├── Business  │
│  ├── FeeController            ├── FeeService          ├── Logic     │
│  ├── PlacementController      ├── PlacementService                  │
│  ├── EventController          ├── EventService                      │
│  └── AIController             └── AIService                         │
└─────────────────────────────────────────────────────────────────────┘
                              ↓ JPA/Hibernate ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    PERSISTENCE LAYER                                │
│  Spring Data JPA + Hibernate ORM                                    │
│  ├── StudentRepository        ├── Query Optimization               │
│  ├── AttendanceRepository     ├── Indexing Strategy               │
│  ├── AssignmentRepository     ├── Caching Layer                   │
│  └── Custom Query Methods     └── Connection Pooling              │
└─────────────────────────────────────────────────────────────────────┘
                              ↓ SQL ↓
┌─────────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                                 │
│  PostgreSQL / MySQL                                                 │
│  ├── Users Table              ├── Attendance Table                  │
│  ├── Students Table           ├── Assignments Table                │
│  ├── Fees Table               ├── Event Registrations              │
│  └── Indexes & Constraints    └── Data Integrity                   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Student Creation Flow

```
React Form (Create Student)
    ↓
POST /api/v1/students (StudentController)
    ↓
Input Validation (MethodArgumentNotValid)
    ↓
StudentService.createStudent()
    ├── Check for duplicates
    ├── Hash password (BCrypt)
    ├── Create User entity
    └── Create Student entity
    ↓
StudentRepository.save()
    ↓
Hibernate ORM
    ├── Generate SQL: INSERT INTO users...
    ├── Generate SQL: INSERT INTO students...
    └── Execute in transaction
    ↓
PostgreSQL Database
    ├── users table ← User record
    └── students table ← Student record
    ↓
Response DTO (StudentDTO)
    ↓
HTTP 201 Created
    ↓
React State Update
    ↓
UI Re-renders
```

### Attendance Marking Flow

```
React Attendance Form
    ↓
POST /api/v1/attendance/mark?studentId=1&subject=DSA
    ↓
AttendanceController.markAttendance()
    ↓
Generate QR Code (QRCodeUtil)
    ├── Create QR data: ATTENDANCE_1_DSA_2024-01-15
    ├── Encode to Base64
    └── Return QR image
    ↓
AttendanceService.markAttendance()
    ├── Fetch Student entity
    ├── Create Attendance record
    └── Save with QR code data
    ↓
AttendanceRepository.save()
    ↓
Database Transaction
    ├── INSERT INTO attendance (student_id, subject, status, qr_code_data)
    └── Commit
    ↓
Response with AttendanceDTO
    ↓
Frontend Display QR Code
```

### Search & Filtering Flow

```
React Search Input
    ↓
GET /api/v1/students/search?query=arjun
    ↓
StudentController.searchStudents()
    ↓
StudentService.searchStudents()
    ↓
StudentRepository.searchStudents(@Param("query") String query)
    ↓
JPQL Query:
SELECT s FROM Student s 
WHERE LOWER(s.user.name) LIKE LOWER(CONCAT('%',:query,'%')) 
OR LOWER(s.user.email) LIKE LOWER(CONCAT('%',:query,'%'))
    ↓
Hibernate Translation to SQL:
SELECT * FROM students s 
JOIN users u ON s.user_id = u.id
WHERE LOWER(u.name) LIKE LOWER('%arjun%')
OR LOWER(u.email) LIKE LOWER('%arjun%')
    ↓
Database Query Execution
    ├── Use index on users.name
    ├── Use index on users.email
    └── Return matching rows
    ↓
MapStruct/ModelMapper
    ├── Entity → DTO conversion
    └── Lazy loading resolution
    ↓
List<StudentDTO> Response
    ↓
React renders search results
```

---

## 🔐 Security Architecture

### Authentication Flow (JWT)

```
1. Login Request
   POST /api/v1/auth/login
   {
     "email": "student@campus.edu",
     "password": "password123"
   }

2. AuthController.login()
   ├── Load user from database
   ├── Verify password (BCrypt)
   ├── Create JWT token
   └── Return token

3. JWT Token Structure
   Header: {
     "alg": "HS256",
     "typ": "JWT"
   }
   Payload: {
     "sub": "student@campus.edu",
     "role": "STUDENT",
     "iat": 1705320000,
     "exp": 1705406400
   }
   Signature: HMACSHA256(secret_key)

4. Client stores JWT in localStorage

5. Subsequent Requests
   GET /api/v1/students
   Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

6. JwtAuthenticationFilter intercepts request
   ├── Extract token from header
   ├── Validate signature
   ├── Check expiration
   └── Load user authorities

7. Spring Security
   ├── Create Authentication object
   ├── Check @PreAuthorize("hasRole('ADMIN')")
   ├── Allow or deny access
```

### Authorization with Roles

```
@PreAuthorize("hasRole('ADMIN')")
→ Only ADMIN can access

@PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
→ ADMIN or FACULTY can access

@PreAuthorize("hasRole('STUDENT')")
→ Only STUDENT can access

Custom checks:
@PreAuthorize("@permissionService.canEditStudent(#studentId)")
→ Custom permission logic
```

---

## 🚀 API Endpoints Summary

### Authentication (5 endpoints)
```
POST   /api/v1/auth/login              - User Login
POST   /api/v1/auth/register           - User Registration
POST   /api/v1/auth/refresh            - Refresh JWT
POST   /api/v1/auth/logout             - Logout
GET    /api/v1/auth/validate           - Validate Token
```

### Students (8 endpoints)
```
GET    /api/v1/students                - List all students (paginated)
POST   /api/v1/students                - Create student
GET    /api/v1/students/{id}           - Get student by ID
PUT    /api/v1/students/{id}           - Update student
DELETE /api/v1/students/{id}           - Delete student
GET    /api/v1/students/search         - Search students
GET    /api/v1/students/stats          - Get statistics
POST   /api/v1/students/{id}/performance/predict - Predict performance
```

### Attendance (6 endpoints)
```
POST   /api/v1/attendance/mark         - Mark attendance
GET    /api/v1/attendance/student/{id} - Get student attendance
GET    /api/v1/attendance/report       - Generate report
GET    /api/v1/attendance/qrcode       - Generate QR code
PUT    /api/v1/attendance/{id}         - Update record
GET    /api/v1/attendance/stats        - Get statistics
```

### Assignments (6 endpoints)
```
GET    /api/v1/assignments             - List assignments
POST   /api/v1/assignments             - Create assignment
GET    /api/v1/assignments/{id}        - Get details
POST   /api/v1/submissions             - Submit work
PUT    /api/v1/submissions/{id}        - Grade submission
GET    /api/v1/submissions/student     - Get submissions
```

### Fees (6 endpoints)
```
GET    /api/v1/fees                    - List all fees
POST   /api/v1/fees                    - Create fee record
GET    /api/v1/fees/student            - Get student fees
POST   /api/v1/payments                - Process payment
GET    /api/v1/payments/history        - Payment history
GET    /api/v1/fees/report             - Generate report
```

### Placement (6 endpoints)
```
GET    /api/v1/jobs                    - List all jobs
POST   /api/v1/jobs                    - Create job posting
GET    /api/v1/jobs/{id}               - Get job details
POST   /api/v1/applications            - Apply for job
GET    /api/v1/applications/student    - Get applications
PUT    /api/v1/applications/{id}       - Update status
```

### Events (6 endpoints)
```
GET    /api/v1/events                  - List all events
POST   /api/v1/events                  - Create event
GET    /api/v1/events/{id}             - Get event details
POST   /api/v1/registrations           - Register for event
GET    /api/v1/registrations           - Get registrations
DELETE /api/v1/registrations/{id}      - Unregister
```

### AI Assistant (2 endpoints)
```
POST   /api/v1/ai/chat                 - Chat with AI
GET    /api/v1/ai/suggestions          - Get suggestions
```

**Total: 43 REST API endpoints**

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'FACULTY', 'STUDENT') NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    version BIGINT DEFAULT 0
);
```

### Students Table
```sql
CREATE TABLE students (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    roll_number VARCHAR(50) NOT NULL UNIQUE,
    department VARCHAR(100),
    cgpa DECIMAL(3, 2),
    status ENUM('ACTIVE', 'INACTIVE', 'GRADUATED') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_department (department),
    INDEX idx_status (status),
    INDEX idx_cgpa (cgpa)
);
```

### Attendance Table
```sql
CREATE TABLE attendance (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    subject VARCHAR(100) NOT NULL,
    status ENUM('PRESENT', 'ABSENT', 'LATE') NOT NULL,
    attendance_date DATE NOT NULL,
    qr_code_data LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    INDEX idx_student_date (student_id, attendance_date),
    INDEX idx_subject (subject)
);
```

### Assignments Table
```sql
CREATE TABLE assignments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    subject VARCHAR(100),
    due_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_subject (subject),
    INDEX idx_due_date (due_date)
);
```

### Assignment Submissions Table
```sql
CREATE TABLE assignment_submissions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    assignment_id BIGINT NOT NULL,
    file_url VARCHAR(500),
    status ENUM('SUBMITTED', 'GRADED', 'PENDING') DEFAULT 'PENDING',
    grade INT,
    feedback LONGTEXT,
    submitted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
    UNIQUE KEY unique_student_assignment (student_id, assignment_id),
    INDEX idx_status (status)
);
```

---

## 📈 Performance Optimization Strategies

### 1. Database Indexing
```
- Primary Keys: auto-indexed
- Foreign Keys: indexed for join performance
- Search Fields: users.email, students.roll_number
- Range Queries: attendance.attendance_date
- Filtering: status, department, subject
```

### 2. Query Optimization
```sql
-- Bad: N+1 queries
SELECT * FROM students;
for each student:
    SELECT * FROM attendance WHERE student_id = ?

-- Good: JOIN with pagination
SELECT s.*, COUNT(a.id) as attendance_count
FROM students s
LEFT JOIN attendance a ON s.id = a.student_id
GROUP BY s.id
LIMIT 10;
```

### 3. Caching Strategy
```
Cache Layers:
1. Application Cache (EhCache)
   - Student data
   - Course information
   - Static lookups

2. Database Query Cache (MySQL Query Cache)
   - Frequently accessed data
   - Reports and statistics

3. HTTP Cache Headers
   - Student photos (long TTL)
   - Static assets (very long TTL)
```

### 4. Pagination
```
All list endpoints use pagination:
GET /api/v1/students?page=0&size=10
    ↓
Pageable pageable = PageRequest.of(0, 10);
studentRepository.findAll(pageable);
    ↓
Returns: Page<Student> with hasNext(), hasPrevious(), etc.
```

---

## 🧮 DSA Time Complexity

### Operations Used in APIs

```
Student Search by Name/Email:
- Algorithm: BinarySearchTree or HashMap
- Time: O(log n) for BST, O(1) for HashMap
- Used in: SearchStudents endpoint

Attendance Report Generation:
- Algorithm: Stream processing + aggregation
- Time: O(n) where n = attendance records
- Space: O(1) for aggregates

Student Grouping by Performance:
- Algorithm: QuickSort + grouping
- Time: O(n log n) for sorting
- Space: O(n) for grouped results

Timetable Conflict Detection:
- Algorithm: Graph algorithms
- Time: O(V + E) for conflict resolution
- Space: O(V + E) for graph representation
```

---

## 🔄 Transaction Management

### ACID Properties

```
Atomicity: @Transactional
- All or nothing
- Example: Create student with user

Consistency: Database constraints
- Foreign keys
- Check constraints
- Unique constraints

Isolation: Transaction isolation levels
- READ_COMMITTED (default)
- Prevents dirty reads

Durability: PostgreSQL WAL
- Write-Ahead Logging
- Guarantees persistence
```

---

## 📊 Monitoring & Observability

### Logging Strategy
```properties
# application.properties
logging.level.com.smartcampus=DEBUG
logging.level.org.springframework.web=INFO
logging.level.org.hibernate.SQL=DEBUG
logging.file.name=logs/application.log
logging.pattern.file=%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n
```

### Spring Actuator Endpoints
```
GET /actuator/health          → Health check
GET /actuator/metrics         → Application metrics
GET /actuator/env             → Environment info
GET /actuator/loggers         → Logger configuration
```

---

## 🚀 Deployment Architecture

### Development
```
Frontend: npm run dev (localhost:5173)
Backend: mvn spring-boot:run (localhost:8080)
Database: PostgreSQL (localhost:5432)
```

### Production
```
┌──────────────────────────────────────┐
│         Load Balancer (Nginx)        │
└──────────────────────────────────────┘
              ↓ ↓ ↓
┌──────────┬──────────┬──────────┐
│ Backend1 │ Backend2 │ Backend3 │  (Spring Boot replicas)
└──────────┴──────────┴──────────┘
              ↓
┌──────────────────────────────────────┐
│   PostgreSQL with Replication        │
└──────────────────────────────────────┘

Frontend: CDN + Static hosting (Netlify/Vercel)
Backend: Docker + Kubernetes
Database: Managed PostgreSQL (AWS RDS/Azure Database)
```

---

## 📋 Deployment Checklist

- [ ] Update database credentials
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS for frontend domain
- [ ] Set up logging and monitoring
- [ ] Configure database backups
- [ ] Enable rate limiting
- [ ] Set up CI/CD pipeline
- [ ] Configure environment variables
- [ ] Test all API endpoints
- [ ] Performance testing
- [ ] Security audit
- [ ] Load testing

---

This complete architecture provides:
✅ Scalable microservices-ready design
✅ Strong data structure implementations
✅ Efficient algorithms for campus operations
✅ Production-ready security
✅ Comprehensive API coverage
✅ Optimized database design
✅ Advanced monitoring capabilities
✅ High availability potential

