# Smart Campus Management System - Full Stack Backend Setup

## Backend Architecture Overview

```
FULL STACK ARCHITECTURE
=======================

Frontend (React/TypeScript)
        ↓
   REST API Gateway
        ↓
Spring Boot Application
├── Controllers
├── Services
├── Repositories
├── Data Structures
├── Algorithms
└── Business Logic
        ↓
Database (PostgreSQL/MySQL)
```

---

## Backend Technology Stack

### Core Framework
- **Spring Boot** 3.2.0 - REST API & Dependency Injection
- **Spring Data JPA** - ORM & Database Operations
- **Spring Security** - Authentication & Authorization
- **Maven** - Build Management

### Database
- **PostgreSQL** or **MySQL** - Relational Database
- **Hibernate** - ORM Framework
- **Flyway** - Database Migrations

### Additional Libraries
- **Lombok** - Code Generation
- **Jackson** - JSON Processing
- **JWT (jjwt)** - Token-based Authentication
- **Apache Commons** - Utilities
- **SLF4J + Logback** - Logging

### Development Tools
- **IDE**: IntelliJ IDEA / Eclipse / VS Code
- **JDK**: Java 17+
- **Build Tool**: Maven 3.8+
- **Version Control**: Git

---

## Project Structure

```
smart-campus-backend/
├── src/
│   ├── main/
│   │   ├── java/com/smartcampus/
│   │   │   ├── config/          # Configuration classes
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── DatabaseConfig.java
│   │   │   │   └── CorsConfig.java
│   │   │   │
│   │   │   ├── controller/      # REST Controllers
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── StudentController.java
│   │   │   │   ├── AttendanceController.java
│   │   │   │   ├── TimetableController.java
│   │   │   │   ├── AssignmentController.java
│   │   │   │   ├── FeeController.java
│   │   │   │   ├── PlacementController.java
│   │   │   │   ├── EventController.java
│   │   │   │   └── AIAssistantController.java
│   │   │   │
│   │   │   ├── service/         # Business Logic
│   │   │   │   ├── StudentService.java
│   │   │   │   ├── AttendanceService.java
│   │   │   │   ├── TimetableService.java
│   │   │   │   ├── AssignmentService.java
│   │   │   │   ├── FeeService.java
│   │   │   │   ├── PlacementService.java
│   │   │   │   ├── EventService.java
│   │   │   │   ├── AIAssistantService.java
│   │   │   │   └── AuthService.java
│   │   │   │
│   │   │   ├── repository/      # Data Access
│   │   │   │   ├── StudentRepository.java
│   │   │   │   ├── AttendanceRepository.java
│   │   │   │   ├── TimetableRepository.java
│   │   │   │   ├── AssignmentRepository.java
│   │   │   │   ├── FeeRepository.java
│   │   │   │   ├── PlacementRepository.java
│   │   │   │   ├── EventRepository.java
│   │   │   │   ├── UserRepository.java
│   │   │   │   └── CustomRepositoryImpl.java
│   │   │   │
│   │   │   ├── entity/          # JPA Entities
│   │   │   │   ├── User.java
│   │   │   │   ├── Student.java
│   │   │   │   ├── Attendance.java
│   │   │   │   ├── TimeSlot.java
│   │   │   │   ├── Assignment.java
│   │   │   │   ├── Fee.java
│   │   │   │   ├── JobPosting.java
│   │   │   │   ├── Event.java
│   │   │   │   └── Notification.java
│   │   │   │
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   ├── StudentDTO.java
│   │   │   │   ├── AttendanceDTO.java
│   │   │   │   ├── AssignmentDTO.java
│   │   │   │   ├── LoginRequest.java
│   │   │   │   └── ApiResponse.java
│   │   │   │
│   │   │   ├── util/            # Utility Classes
│   │   │   │   ├── JwtUtil.java
│   │   │   │   ├── DateUtil.java
│   │   │   │   ├── ValidationUtil.java
│   │   │   │   └── QRCodeUtil.java
│   │   │   │
│   │   │   ├── exception/       # Exception Handling
│   │   │   │   ├── ResourceNotFoundException.java
│   │   │   │   ├── ValidationException.java
│   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │
│   │   │   ├── security/        # Security Classes
│   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   └── CustomUserDetailsService.java
│   │   │   │
│   │   │   ├── dsa/             # Data Structures & Algorithms
│   │   │   │   ├── LinkedList.java
│   │   │   │   ├── BinarySearchTree.java
│   │   │   │   ├── Graph.java
│   │   │   │   ├── HashTable.java
│   │   │   │   ├── PriorityQueue.java
│   │   │   │   ├── Sorting.java
│   │   │   │   ├── Searching.java
│   │   │   │   └── GraphAlgorithms.java
│   │   │   │
│   │   │   ├── algorithm/       # Business Algorithms
│   │   │   │   ├── PerformancePrediction.java
│   │   │   │   ├── SchedulingAlgorithm.java
│   │   │   │   ├── StudentGrouping.java
│   │   │   │   └── OptimalPathFinding.java
│   │   │   │
│   │   │   └── SmartCampusApplication.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── application-dev.properties
│   │       ├── application-prod.properties
│   │       └── db/migration/
│   │           └── V1__Initial_Schema.sql
│   │
│   └── test/java/
│       └── com/smartcampus/
│           ├── service/
│           ├── repository/
│           └── controller/
│
├── pom.xml
├── README.md
└── docker-compose.yml
```

---

## Maven POM Configuration

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.smartcampus</groupId>
    <artifactId>smart-campus-backend</artifactId>
    <version>2.0.0</version>
    <packaging>jar</packaging>
    <name>Smart Campus Management - Backend</name>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>

    <properties>
        <java.version>17</java.version>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
    </properties>

    <dependencies>
        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Spring Data JPA -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>

        <!-- Spring Security -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>

        <!-- JWT -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.12.3</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>0.12.3</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>0.12.3</version>
            <scope>runtime</scope>
        </dependency>

        <!-- Database -->
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>mysql</groupId>
            <artifactId>mysql-connector-java</artifactId>
            <version>8.0.33</version>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- QR Code -->
        <dependency>
            <groupId>com.google.zxing</groupId>
            <artifactId>core</artifactId>
            <version>3.5.3</version>
        </dependency>
        <dependency>
            <groupId>com.google.zxing</groupId>
            <artifactId>javase</artifactId>
            <version>3.5.3</version>
        </dependency>

        <!-- Apache Commons -->
        <dependency>
            <groupId>org.apache.commons</groupId>
            <artifactId>commons-lang3</artifactId>
        </dependency>

        <!-- Testing -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

---

## Database Schema Design

### Entity Relationship Diagram

```
USER (1) -------- (N) STUDENT
                    |
                    ├---- (N) ATTENDANCE
                    ├---- (N) ASSIGNMENT_SUBMISSION
                    ├---- (N) FEE_RECORD
                    ├---- (N) JOB_APPLICATION
                    └---- (N) EVENT_REGISTRATION

COURSE (1) ------- (N) TIME_SLOT
                    |
                    └---- (N) ASSIGNMENT

INSTRUCTOR (1) --- (N) TIME_SLOT

COMPANY (1) ------ (N) JOB_POSTING
                    |
                    └---- (N) JOB_APPLICATION
```

---

## Core Implementation Files

### 1. Application Properties

```properties
# application.properties
server.port=8080
server.servlet.context-path=/api/v1

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/smartcampus
spring.datasource.username=postgres
spring.datasource.password=password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration
jwt.secret=your-secret-key-min-32-characters
jwt.expiration=86400000

# Application Configuration
app.name=Smart Campus Management System
app.version=2.0.0
app.description=Complete Campus Management Platform

# Logging
logging.level.root=INFO
logging.level.com.smartcampus=DEBUG
```

---

## API Endpoints

### Authentication Endpoints

```
POST   /api/v1/auth/login          - User Login
POST   /api/v1/auth/register       - User Registration
POST   /api/v1/auth/refresh        - Refresh JWT Token
POST   /api/v1/auth/logout         - User Logout
GET    /api/v1/auth/validate       - Validate Token
```

### Student Management Endpoints

```
GET    /api/v1/students             - Get All Students (with pagination)
POST   /api/v1/students             - Create Student
GET    /api/v1/students/{id}        - Get Student by ID
PUT    /api/v1/students/{id}        - Update Student
DELETE /api/v1/students/{id}        - Delete Student
GET    /api/v1/students/search      - Search Students
GET    /api/v1/students/stats       - Get Student Statistics
```

### Attendance Endpoints

```
GET    /api/v1/attendance           - Get Attendance Records
POST   /api/v1/attendance           - Mark Attendance
GET    /api/v1/attendance/qrcode    - Generate QR Code
GET    /api/v1/attendance/student   - Get Student Attendance
PUT    /api/v1/attendance/{id}      - Update Attendance
GET    /api/v1/attendance/report    - Get Attendance Report
```

### Timetable Endpoints

```
GET    /api/v1/timetable            - Get Timetable
POST   /api/v1/timetable            - Create Slot
GET    /api/v1/timetable/day        - Get Slots by Day
PUT    /api/v1/timetable/{id}       - Update Slot
DELETE /api/v1/timetable/{id}       - Delete Slot
GET    /api/v1/timetable/conflict   - Check Conflicts
```

### Assignment Endpoints

```
GET    /api/v1/assignments          - Get Assignments
POST   /api/v1/assignments          - Create Assignment
GET    /api/v1/assignments/{id}     - Get Assignment Details
POST   /api/v1/submissions          - Submit Assignment
PUT    /api/v1/submissions/{id}     - Grade Submission
GET    /api/v1/submissions/student  - Get Student Submissions
```

### Fee Management Endpoints

```
GET    /api/v1/fees                 - Get All Fees
POST   /api/v1/fees                 - Create Fee Record
GET    /api/v1/fees/student         - Get Student Fees
POST   /api/v1/payments             - Process Payment
GET    /api/v1/payments/history     - Get Payment History
GET    /api/v1/fees/report          - Get Fee Report
```

### Placement Endpoints

```
GET    /api/v1/jobs                 - Get All Job Postings
POST   /api/v1/jobs                 - Create Job Posting
GET    /api/v1/jobs/{id}            - Get Job Details
POST   /api/v1/applications         - Apply for Job
GET    /api/v1/applications/student - Get Applications
PUT    /api/v1/applications/{id}    - Update Application Status
```

### Event Endpoints

```
GET    /api/v1/events               - Get All Events
POST   /api/v1/events               - Create Event
GET    /api/v1/events/{id}          - Get Event Details
POST   /api/v1/registrations        - Register for Event
GET    /api/v1/registrations        - Get Registrations
DELETE /api/v1/registrations/{id}   - Unregister Event
```

### AI Assistant Endpoint

```
POST   /api/v1/ai/chat              - Chat with AI Assistant
GET    /api/v1/ai/suggestions       - Get AI Suggestions
```

---

## Strong DSA Implementation

### Data Structures Implemented

1. **LinkedList** - Custom implementation
2. **BinarySearchTree** - For efficient searching
3. **Graph** - For campus network modeling
4. **HashTable** - For fast lookups
5. **PriorityQueue** - For task scheduling
6. **Heap** - For sorting and optimization

### Algorithms Implemented

1. **Sorting**: QuickSort, MergeSort, HeapSort
2. **Searching**: BinarySearch, LinearSearch, BFS, DFS
3. **Graph**: Dijkstra, BFS, DFS, Topological Sort
4. **Dynamic Programming**: Optimal scheduling, Resource allocation
5. **Greedy**: Time slot allocation, Conflict resolution

---

## Key Java Implementation Examples

### 1. Entity Class Example

```java
// Student.java
@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;

    private String rollNumber;
    private String department;
    private Double cgpa;

    @Enumerated(EnumType.STRING)
    private StudentStatus status = StudentStatus.ACTIVE;

    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL)
    private List<Attendance> attendanceRecords;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
```

### 2. Service Class Example

```java
// StudentService.java
@Service
@Transactional
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository studentRepository;
    private final ModelMapper modelMapper;

    public List<StudentDTO> getAllStudents(Pageable pageable) {
        return studentRepository.findAll(pageable)
            .stream()
            .map(student -> modelMapper.map(student, StudentDTO.class))
            .collect(Collectors.toList());
    }

    public StudentDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return modelMapper.map(student, StudentDTO.class);
    }

    public StudentDTO createStudent(StudentDTO dto) {
        Student student = modelMapper.map(dto, Student.class);
        student = studentRepository.save(student);
        return modelMapper.map(student, StudentDTO.class);
    }

    public StudentDTO updateStudent(Long id, StudentDTO dto) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        modelMapper.map(dto, student);
        student = studentRepository.save(student);
        return modelMapper.map(student, StudentDTO.class);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    public List<StudentDTO> searchStudents(String query) {
        return studentRepository.searchByNameOrEmail(query)
            .stream()
            .map(student -> modelMapper.map(student, StudentDTO.class))
            .collect(Collectors.toList());
    }

    public StudentStatistics getStatistics() {
        long totalStudents = studentRepository.count();
        double averageCGPA = studentRepository.getAverageCGPA();
        long activeStudents = studentRepository.countByStatus(StudentStatus.ACTIVE);
        
        return StudentStatistics.builder()
            .totalStudents(totalStudents)
            .averageCGPA(averageCGPA)
            .activeStudents(activeStudents)
            .build();
    }
}
```

### 3. Controller Class Example

```java
// StudentController.java
@RestController
@RequestMapping("/api/v1/students")
@RequiredArgsConstructor
@Slf4j
public class StudentController {
    private final StudentService studentService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<?> getAllStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            List<StudentDTO> students = studentService.getAllStudents(pageable);
            return ResponseEntity.ok(new ApiResponse<>(true, "Students retrieved", students));
        } catch (Exception e) {
            log.error("Error fetching students", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, "Error fetching students", null));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        try {
            StudentDTO student = studentService.getStudentById(id);
            return ResponseEntity.ok(new ApiResponse<>(true, "Student retrieved", student));
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createStudent(@Valid @RequestBody StudentDTO dto) {
        try {
            StudentDTO student = studentService.createStudent(dto);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponse<>(true, "Student created", student));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse<>(false, "Error creating student", null));
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchStudents(@RequestParam String query) {
        List<StudentDTO> results = studentService.searchStudents(query);
        return ResponseEntity.ok(new ApiResponse<>(true, "Search results", results));
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStatistics() {
        StudentStatistics stats = studentService.getStatistics();
        return ResponseEntity.ok(new ApiResponse<>(true, "Statistics", stats));
    }
}
```

---

## Docker Setup

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    container_name: smartcampus-db
    environment:
      POSTGRES_DB: smartcampus
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: .
    container_name: smartcampus-backend
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/smartcampus
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: password
    depends_on:
      - postgres
    volumes:
      - ./src:/app/src
    command: mvn spring-boot:run

volumes:
  postgres_data:
```

---

## Installation & Running Backend

### Prerequisites
- Java 17+
- Maven 3.8+
- PostgreSQL 12+

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd smart-campus-backend

# 2. Install dependencies
mvn clean install

# 3. Configure database
# Edit application.properties with your DB credentials

# 4. Run database migrations
mvn flyway:migrate

# 5. Run the application
mvn spring-boot:run

# 6. Build for production
mvn clean package

# 7. Run with Docker
docker-compose up -d
```

---

## Testing

```bash
# Run unit tests
mvn test

# Run integration tests
mvn verify

# Run specific test class
mvn test -Dtest=StudentServiceTest

# Run with coverage
mvn test jacoco:report
```

---

## Performance Optimization

### 1. Database Optimization
- Indexing on frequently searched columns
- Query optimization with JPA projections
- Connection pooling with HikariCP

### 2. Caching Strategy
- Redis for session management
- EhCache for frequently accessed data
- @Cacheable annotations on service methods

### 3. API Optimization
- Pagination for large datasets
- Lazy loading for relationships
- DTOs to minimize data transfer

---

## Security Implementation

### JWT Authentication
- Token generation on login
- Token validation on each request
- Refresh token mechanism
- Expiration handling

### Authorization
- Role-based access control (RBAC)
- Method-level security with @PreAuthorize
- Resource-level permissions

### Data Protection
- Password encryption with BCrypt
- CORS configuration
- HTTPS enforcement in production
- Input validation and sanitization

---

## Deployment

### Production Checklist
- [ ] Change default credentials
- [ ] Enable HTTPS/SSL
- [ ] Configure production database
- [ ] Set up logging and monitoring
- [ ] Enable security headers
- [ ] Configure CORS properly
- [ ] Set up automated backups
- [ ] Configure rate limiting
- [ ] Enable API versioning
- [ ] Set up error tracking (Sentry)

---

## Monitoring & Logging

### Spring Actuator
```
GET /actuator/health          - Application health
GET /actuator/metrics         - Application metrics
GET /actuator/env            - Environment properties
```

### Logging Configuration
```properties
logging.level.com.smartcampus=DEBUG
logging.file.name=logs/application.log
logging.pattern.file=%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n
```

---

## Next Steps

1. Implement all entity classes
2. Create repository interfaces with custom queries
3. Develop service layer with business logic
4. Build REST controllers with proper error handling
5. Implement DSA-based algorithms
6. Add comprehensive unit tests
7. Setup CI/CD pipeline
8. Configure production deployment

---

This provides a complete backend infrastructure for your Smart Campus Management System!
