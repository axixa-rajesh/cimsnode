# Coaching Institute Management System 15-Day Sequelize Build Plan

## 1. Project Goal

Build a complete coaching institute management system in 15 working days.

Follow the design, schema, API list, UI layout, and daily tasks in this document exactly. Students should only build what is written here.

## 2. Fixed Technology Stack

- Frontend: `React` with `Vite`
- Backend: `Node.js` with `Express`
- Module System: `ES module`
- Database: `MySQL`
- ORM: `sequelize`
- DB Driver: `mysql2`
- Auth: `JWT` + `bcryptjs`
- Validation: `express-validator`
- Config: `dotenv`
- API Calls: `axios`

## 3. Fixed Product Design

### 3.1 User Roles

- `admin`
- `branch_manager`
- `teacher`
- `student`
- `parent`
- `accountant`

### 3.2 Core Rules

- Every user must have one role.
- Every branch must belong to one institute.
- Every course, batch, student, teacher, invoice, and payment must belong to a branch.
- Every active batch must belong to one course and one academic session.
- A student can be enrolled in only one active batch for the same course and session.
- Attendance must be marked for one batch, subject, teacher, and date.
- One student can have only one attendance record in one attendance session.
- Assignment submissions are allowed only for students enrolled in the assignment batch.
- Result percentage must be calculated as `obtained_marks / total_marks * 100`.
- Invoice payment status must update after every successful payment:
  - `unpaid` when total paid is `0.00`
  - `partial` when total paid is greater than `0.00` and less than `net_amount`
  - `paid` when total paid is equal to `net_amount`
- Receipt must be created after every successful payment.
- Parent portal data must show only linked student records.
- Student portal data must show only logged-in student records.
- Teacher portal data must show only assigned batches, subjects, attendance, materials, assignments, and tests.
- Do not hard-delete master records. Use `status` fields.

### 3.3 Fixed Enum Values

| Field | Allowed Values |
| --- | --- |
| `status` | `active`, `inactive` |
| `lead_status` | `new`, `follow_up`, `converted`, `closed` |
| `admission_status` | `pending`, `confirmed`, `cancelled` |
| `gender` | `male`, `female`, `other` |
| `batch_mode` | `offline`, `online`, `hybrid` |
| `attendance_status` | `present`, `absent`, `late` |
| `material_type` | `pdf`, `video`, `link`, `document` |
| `assignment.status` | `draft`, `published`, `closed` |
| `submission.status` | `submitted`, `graded`, `late` |
| `test_type` | `online`, `offline` |
| `test.status` | `draft`, `published`, `completed`, `cancelled` |
| `result.status` | `draft`, `published` |
| `notice_type` | `general`, `batch`, `student`, `teacher` |
| `ticket_status` | `open`, `in_progress`, `resolved`, `closed` |
| `priority` | `low`, `medium`, `high` |
| `payment_status` | `unpaid`, `partial`, `paid` |
| `payment_method` | `cash`, `card`, `upi`, `bank_transfer` |
| `payment.payment_status` | `success`, `failed`, `refunded` |

## 4. Student Ownership

| Student | Main Work |
| --- | --- |
| `Student 1` | frontend app structure, layout, shared components, page UI, frontend API integration |
| `Student 2` | backend setup, auth, middleware, shared backend structure, validation, error handling |
| `Student 3` | institutes, branches, sessions, courses, subjects, batches, students, teachers |
| `Student 4` | admissions, guardians, enrollments, timetable, attendance, materials, assignments |
| `Student 5` | tests, results, notices, notifications, doubt tickets, portals, role access |
| `Student 6` | fees, invoices, payments, receipts, dashboard, reports, seeders, final testing |

## 5. Exact Database Design

Use these rules on every model:

- Use singular Sequelize model names.
- Use `underscored: true`.
- Use Sequelize timestamps so every table has `created_at` and `updated_at`.
- Use `STRING(36)` primary keys to store UUID values.
- Use `DECIMAL(10,2)` for money fields.
- Use ES module syntax in all backend files.

### 5.1 Main Models

| Model | Primary Key | Important Fields |
| --- | --- | --- |
| `Role` | `role_id` | `role_name`, `description`, `status` |
| `User` | `user_id` | `full_name`, `email`, `phone`, `password_hash`, `role_id`, `status` |
| `Institute` | `institute_id` | `institute_name`, `institute_code`, `email`, `phone`, `website`, `address`, `status` |
| `Branch` | `branch_id` | `institute_id`, `branch_name`, `branch_code`, `phone`, `email`, `address`, `city`, `state`, `status` |
| `AcademicSession` | `session_id` | `branch_id`, `session_name`, `start_date`, `end_date`, `is_current`, `status` |
| `Course` | `course_id` | `branch_id`, `course_name`, `course_code`, `description`, `duration_months`, `status` |
| `Subject` | `subject_id` | `course_id`, `subject_name`, `subject_code`, `description`, `status` |
| `Batch` | `batch_id` | `branch_id`, `course_id`, `session_id`, `batch_name`, `batch_code`, `batch_mode`, `start_date`, `end_date`, `capacity`, `status` |
| `Student` | `student_id` | `branch_id`, `user_id`, `admission_no`, `roll_no`, `full_name`, `gender`, `dob`, `email`, `phone`, `address`, `status` |
| `Guardian` | `guardian_id` | `student_id`, `user_id`, `guardian_name`, `relation`, `phone`, `email`, `occupation`, `status` |
| `Teacher` | `teacher_id` | `branch_id`, `user_id`, `employee_code`, `full_name`, `phone`, `email`, `qualification`, `joining_date`, `status` |
| `AdmissionLead` | `lead_id` | `branch_id`, `student_name`, `parent_name`, `phone`, `email`, `course_interest`, `lead_status`, `remarks` |
| `Admission` | `admission_id` | `lead_id`, `student_id`, `branch_id`, `session_id`, `admission_date`, `admission_status` |
| `Enrollment` | `enrollment_id` | `student_id`, `course_id`, `batch_id`, `session_id`, `enrollment_date`, `status` |
| `BatchTeacher` | `batch_teacher_id` | `batch_id`, `teacher_id`, `subject_id`, `assigned_on`, `status` |
| `ClassRoom` | `class_room_id` | `branch_id`, `room_name`, `room_code`, `capacity`, `status` |
| `Timetable` | `timetable_id` | `batch_id`, `subject_id`, `teacher_id`, `class_room_id`, `day_of_week`, `start_time`, `end_time`, `status` |
| `AttendanceSession` | `attendance_session_id` | `batch_id`, `subject_id`, `teacher_id`, `attendance_date`, `status` |
| `AttendanceRecord` | `attendance_record_id` | `attendance_session_id`, `student_id`, `attendance_status`, `remarks`, `marked_by` |
| `Material` | `material_id` | `batch_id`, `subject_id`, `teacher_id`, `title`, `description`, `material_type`, `file_url`, `video_url`, `status` |
| `Assignment` | `assignment_id` | `batch_id`, `subject_id`, `teacher_id`, `title`, `description`, `assigned_date`, `due_date`, `max_marks`, `status` |
| `AssignmentSubmission` | `submission_id` | `assignment_id`, `student_id`, `submission_text`, `file_url`, `submitted_at`, `marks_awarded`, `feedback_text`, `status` |
| `Test` | `test_id` | `batch_id`, `subject_id`, `teacher_id`, `title`, `test_type`, `test_date`, `duration_minutes`, `max_marks`, `status` |
| `Result` | `result_id` | `student_id`, `test_id`, `batch_id`, `total_marks`, `obtained_marks`, `percentage`, `grade`, `published_at`, `status` |
| `Notice` | `notice_id` | `branch_id`, `title`, `description`, `notice_type`, `target_id`, `publish_at`, `expiry_at`, `created_by`, `status` |
| `DoubtTicket` | `ticket_id` | `student_id`, `subject_id`, `teacher_id`, `title`, `description`, `priority`, `ticket_status` |
| `FeeStructure` | `fee_structure_id` | `course_id`, `fee_name`, `total_amount`, `installment_count`, `status` |
| `Invoice` | `invoice_id` | `student_id`, `fee_structure_id`, `invoice_no`, `invoice_date`, `total_amount`, `discount_amount`, `net_amount`, `due_date`, `payment_status`, `status` |
| `Payment` | `payment_id` | `student_id`, `invoice_id`, `payment_date`, `amount`, `payment_method`, `payment_status`, `transaction_ref`, `received_by` |
| `Receipt` | `receipt_id` | `payment_id`, `receipt_no`, `receipt_date`, `issued_by` |
| `AuditLog` | `log_id` | `user_id`, `action`, `entity_name`, `entity_id`, `old_value`, `new_value`, `created_at` |

## 6. Exact Sequelize Associations

- `Role.hasMany(User)` and `User.belongsTo(Role)`
- `Institute.hasMany(Branch)` and `Branch.belongsTo(Institute)`
- `Branch.hasMany(AcademicSession)` and `AcademicSession.belongsTo(Branch)`
- `Branch.hasMany(Course)` and `Course.belongsTo(Branch)`
- `Course.hasMany(Subject)` and `Subject.belongsTo(Course)`
- `Course.hasMany(Batch)` and `Batch.belongsTo(Course)`
- `AcademicSession.hasMany(Batch)` and `Batch.belongsTo(AcademicSession)`
- `Branch.hasMany(Student)` and `Student.belongsTo(Branch)`
- `User.hasOne(Student)` and `Student.belongsTo(User)`
- `Student.hasMany(Guardian)` and `Guardian.belongsTo(Student)`
- `User.hasOne(Guardian)` and `Guardian.belongsTo(User)`
- `Branch.hasMany(Teacher)` and `Teacher.belongsTo(Branch)`
- `User.hasOne(Teacher)` and `Teacher.belongsTo(User)`
- `Branch.hasMany(AdmissionLead)` and `AdmissionLead.belongsTo(Branch)`
- `AdmissionLead.hasOne(Admission)` and `Admission.belongsTo(AdmissionLead)`
- `Student.hasOne(Admission)` and `Admission.belongsTo(Student)`
- `Student.hasMany(Enrollment)` and `Enrollment.belongsTo(Student)`
- `Course.hasMany(Enrollment)` and `Enrollment.belongsTo(Course)`
- `Batch.hasMany(Enrollment)` and `Enrollment.belongsTo(Batch)`
- `Batch.hasMany(BatchTeacher)` and `BatchTeacher.belongsTo(Batch)`
- `Teacher.hasMany(BatchTeacher)` and `BatchTeacher.belongsTo(Teacher)`
- `Subject.hasMany(BatchTeacher)` and `BatchTeacher.belongsTo(Subject)`
- `Batch.hasMany(Timetable)` and `Timetable.belongsTo(Batch)`
- `Batch.hasMany(AttendanceSession)` and `AttendanceSession.belongsTo(Batch)`
- `AttendanceSession.hasMany(AttendanceRecord)` and `AttendanceRecord.belongsTo(AttendanceSession)`
- `Student.hasMany(AttendanceRecord)` and `AttendanceRecord.belongsTo(Student)`
- `Batch.hasMany(Material)` and `Material.belongsTo(Batch)`
- `Batch.hasMany(Assignment)` and `Assignment.belongsTo(Batch)`
- `Assignment.hasMany(AssignmentSubmission)` and `AssignmentSubmission.belongsTo(Assignment)`
- `Student.hasMany(AssignmentSubmission)` and `AssignmentSubmission.belongsTo(Student)`
- `Batch.hasMany(Test)` and `Test.belongsTo(Batch)`
- `Test.hasMany(Result)` and `Result.belongsTo(Test)`
- `Student.hasMany(Result)` and `Result.belongsTo(Student)`
- `Branch.hasMany(Notice)` and `Notice.belongsTo(Branch)`
- `Student.hasMany(DoubtTicket)` and `DoubtTicket.belongsTo(Student)`
- `Course.hasMany(FeeStructure)` and `FeeStructure.belongsTo(Course)`
- `Student.hasMany(Invoice)` and `Invoice.belongsTo(Student)`
- `Invoice.hasMany(Payment)` and `Payment.belongsTo(Invoice)`
- `Payment.hasOne(Receipt)` and `Receipt.belongsTo(Payment)`
- `User.hasMany(AuditLog)` and `AuditLog.belongsTo(User)`

## 7. Exact Backend Structure

```text
backend/
  src/
    config/
      database.js
    constants/
      enums.js
    controllers/
    middlewares/
      authMiddleware.js
      roleMiddleware.js
      validateRequest.js
      errorHandler.js
    migrations/
    models/
      index.js
    routes/
    seeders/
    services/
    utils/
      apiResponse.js
      feeCalculator.js
      resultCalculator.js
      auditLogger.js
      receiptGenerator.js
    validators/
  .env
  app.js
  server.js
  package.json
```

### 7.1 API Response Format

Success response:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

### 7.2 ES Module Rules

- Add `"type": "module"` in backend `package.json`.
- Use `import` and `export` in every backend file.
- Do not use `require` or `module.exports`.
- Include file extensions in local imports.

## 8. Exact API List

### 8.1 Auth, Roles, Users

- `POST /auth/login`
- `GET /auth/me`
- `GET /roles`
- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `PATCH /users/:id/status`

### 8.2 Institute and Academic Setup

- `GET /institutes`
- `POST /institutes`
- `PUT /institutes/:id`
- `GET /branches`
- `POST /branches`
- `PUT /branches/:id`
- `PATCH /branches/:id/status`
- `GET /sessions`
- `POST /sessions`
- `PUT /sessions/:id`
- `PATCH /sessions/:id/current`
- `GET /courses`
- `POST /courses`
- `PUT /courses/:id`
- `PATCH /courses/:id/status`
- `GET /subjects`
- `POST /subjects`
- `PUT /subjects/:id`
- `GET /batches`
- `POST /batches`
- `PUT /batches/:id`
- `GET /teachers`
- `POST /teachers`
- `PUT /teachers/:id`
- `POST /batch-teachers`

### 8.3 Admissions, Students, Attendance, Learning

- `GET /admission-leads`
- `POST /admission-leads`
- `PUT /admission-leads/:id`
- `GET /students`
- `GET /students/:id`
- `POST /students`
- `PUT /students/:id`
- `GET /guardians/student/:studentId`
- `POST /guardians`
- `POST /admissions`
- `GET /admissions`
- `POST /enrollments`
- `GET /enrollments`
- `GET /class-rooms`
- `POST /class-rooms`
- `GET /timetables`
- `POST /timetables`
- `PUT /timetables/:id`
- `GET /attendance-sessions`
- `POST /attendance-sessions`
- `GET /attendance-records/session/:sessionId`
- `POST /attendance-records`
- `GET /materials`
- `POST /materials`
- `PUT /materials/:id`
- `GET /assignments`
- `POST /assignments`
- `PUT /assignments/:id`
- `POST /assignment-submissions`
- `PUT /assignment-submissions/:id/grade`

### 8.4 Tests, Communication, Fees, Reports, Portals

- `GET /tests`
- `POST /tests`
- `PUT /tests/:id`
- `GET /results`
- `POST /results`
- `PATCH /results/:id/publish`
- `GET /notices`
- `POST /notices`
- `PUT /notices/:id`
- `GET /doubt-tickets`
- `POST /doubt-tickets`
- `PUT /doubt-tickets/:id`
- `GET /fee-structures`
- `POST /fee-structures`
- `PUT /fee-structures/:id`
- `GET /invoices`
- `POST /invoices`
- `POST /payments`
- `GET /payments`
- `GET /receipts`
- `GET /dashboard/summary`
- `GET /dashboard/recent-activities`
- `GET /reports/admissions`
- `GET /reports/attendance`
- `GET /reports/results`
- `GET /reports/fees`
- `GET /reports/payments`
- `GET /student-portal/profile`
- `GET /student-portal/attendance`
- `GET /student-portal/materials`
- `GET /student-portal/assignments`
- `GET /student-portal/results`
- `GET /student-portal/fees`
- `GET /parent-portal/students`
- `GET /parent-portal/attendance`
- `GET /parent-portal/results`
- `GET /parent-portal/fees`
- `GET /teacher-portal/timetable`
- `GET /teacher-portal/batches`
- `GET /teacher-portal/attendance`
- `GET /teacher-portal/assignments`
- `GET /teacher-portal/tests`

## 9. Exact Frontend Design

### 9.1 Frontend Structure

```text
frontend/
  src/
    components/
      Button.jsx
      Input.jsx
      Select.jsx
      DataTable.jsx
      Modal.jsx
      PageHeader.jsx
      StatusBadge.jsx
      SummaryCard.jsx
    layouts/
      AppLayout.jsx
      PortalLayout.jsx
    pages/
      Login.jsx
      Dashboard.jsx
      Users.jsx
      Institutes.jsx
      Branches.jsx
      Sessions.jsx
      Courses.jsx
      Subjects.jsx
      Batches.jsx
      Teachers.jsx
      AdmissionLeads.jsx
      Students.jsx
      StudentProfile.jsx
      Timetable.jsx
      Attendance.jsx
      Materials.jsx
      Assignments.jsx
      Tests.jsx
      Results.jsx
      Notices.jsx
      DoubtTickets.jsx
      Fees.jsx
      Invoices.jsx
      Payments.jsx
      Reports.jsx
      StudentPortal.jsx
      ParentPortal.jsx
      TeacherPortal.jsx
    routes/
      AppRoutes.jsx
      ProtectedRoute.jsx
    services/
      api.js
      authService.js
      userService.js
      instituteService.js
      academicService.js
      studentService.js
      attendanceService.js
      learningService.js
      financeService.js
      reportService.js
      portalService.js
```

### 9.2 Shared Layout

- Left sidebar: `Dashboard`, `Users`, `Institutes`, `Branches`, `Sessions`, `Courses`, `Subjects`, `Batches`, `Teachers`, `Admissions`, `Students`, `Timetable`, `Attendance`, `Materials`, `Assignments`, `Tests`, `Results`, `Notices`, `Doubt Tickets`, `Fees`, `Invoices`, `Payments`, `Reports`.
- Top navbar with page title, logged-in user name, role name, and logout button.
- Every admin page uses `PageHeader`, filter/search row, main content card, and modal form.

## 10. Exact Seeder Data

Create seeders for:

- 6 roles and 6 users
- 1 institute, 2 branches, 1 current academic session
- 4 courses, 12 subjects, 6 batches, 8 teachers
- 20 students, 20 guardians, 10 admission leads, 12 enrollments
- 6 classrooms, 20 timetable rows, 8 attendance sessions, 80 attendance records
- 12 materials, 8 assignments, 20 submissions
- 6 tests, 30 results, 8 notices, 8 doubt tickets
- 4 fee structures, 12 invoices, 10 payments, 10 receipts

## 11. Main Commands Students Will Use

### 11.1 Backend Setup Commands

- `npm init -y`
- `npm pkg set type=module`
- `npm install express sequelize sequelize-cli`
- `npm install mysql2`
- `npm install dotenv cors bcryptjs jsonwebtoken`
- `npm install express-validator`
- `npm install -D nodemon`

### 11.2 Frontend Setup Commands

- `npm create vite@latest frontend -- --template react`
- `npm install`
- `npm install react-router-dom axios`
- `npm run dev`

### 11.3 Sequelize Commands

- `npx sequelize-cli init`
- `npx sequelize-cli model:generate`
- `npx sequelize-cli migration:create`
- `npx sequelize-cli seed:generate`
- `npx sequelize-cli db:create`
- `npx sequelize-cli db:migrate`
- `npx sequelize-cli db:seed:all`
- `npx sequelize-cli db:migrate:undo`
- `npx sequelize-cli db:seed:undo:all`

## 12. 15-Day Execution Plan

### Day 1 - Create frontend, backend, models, and seeders

- `Student 1`: Create React project, install packages, create frontend folders, and start frontend once.
- `Student 2`: Create Express ES module project, install packages, set `type=module`, and create backend folders.
- `Student 3`: Generate models/migrations for setup, academic, student, and teacher modules.
- `Student 4`: Generate models/migrations for admission, enrollment, timetable, and attendance modules.
- `Student 5`: Generate models/migrations for learning, test, result, notice, and ticket modules.
- `Student 6`: Generate models/migrations for role, user, finance, receipt, audit log, and base seeders.
- `Output`: Project structure, models, migrations, and seeders created.

### Day 2 - Configure Sequelize and finish database files

- `Student 1`: Create route map and page shells.
- `Student 2`: Configure `.env`, Sequelize connection, `models/index.js`, enums, response helper, and error handler.
- `Student 3`: Finish setup and academic constraints.
- `Student 4`: Finish admission, enrollment, timetable, and attendance constraints.
- `Student 5`: Finish learning, test, result, notice, and ticket constraints.
- `Student 6`: Finish role, user, finance, receipt, and audit constraints, then run migrations and seeders.
- `Output`: Database working.

### Day 3 - Build auth and setup backend

- `Student 1`: Build UI for login, dashboard, users, institutes, branches, sessions.
- `Student 2`: Implement login, me, JWT, auth middleware, role middleware, and inactive-user blocking.
- `Student 3`: Build institute and academic setup APIs.
- `Student 4`: Build admission and student APIs.
- `Student 5`: Build learning, tests, results, notices, and ticket APIs.
- `Student 6`: Build roles, users, and base finance APIs.
- `Output`: Auth and setup APIs working.

### Day 4 - Build academic master modules

- `Student 1`: Build courses, subjects, batches, teachers, leads, and students UI.
- `Student 2`: Add validation middleware, password hashing, and audit logger.
- `Student 3`: Implement academic master CRUD APIs.
- `Student 4`: Implement admission, guardian, student, and enrollment APIs.
- `Student 5`: Add role-based access rules.
- `Student 6`: Test academic and student APIs.
- `Output`: Academic modules working.

### Day 5 - Build timetable and attendance backend

- `Student 1`: Build shells for timetable, attendance, learning, finance, reports.
- `Student 2`: Define all Sequelize associations.
- `Student 3`: Add dropdown APIs.
- `Student 4`: Implement classroom, timetable, attendance session, and attendance record APIs.
- `Student 5`: Restrict teacher attendance access.
- `Student 6`: Seed and test timetable and attendance data.
- `Output`: Timetable and attendance backend working.

### Day 6 - Build learning backend

- `Student 1`: Build shared components.
- `Student 2`: Add filter, pagination, and search helpers.
- `Student 3`: Add lookup endpoints.
- `Student 4`: Implement material and assignment APIs.
- `Student 5`: Implement submission and grading APIs.
- `Student 6`: Test learning flows.
- `Output`: Learning backend working.

### Day 7 - Connect auth and setup pages

- `Student 1`: Connect login, protected routes, logout, role sidebar, and setup pages.
- `Student 2`: Apply middleware to protected routes.
- `Student 3`: Connect setup and academic pages.
- `Student 4`: Connect admissions and students pages.
- `Student 5`: Add audit entries.
- `Student 6`: Test frontend CRUD flows.
- `Output`: Setup pages working end to end.

### Day 8 - Connect timetable and attendance pages

- `Student 1`: Build final timetable grid and attendance UI.
- `Student 2`: Add conflict and attendance validators.
- `Student 3`: Add teacher, classroom, and batch conflict checks.
- `Student 4`: Connect timetable and attendance pages.
- `Student 5`: Add portal attendance summaries.
- `Student 6`: Test attendance flows.
- `Output`: Timetable and attendance pages working.

### Day 9 - Connect learning pages

- `Student 1`: Build final materials and assignments UI.
- `Student 2`: Add learning validators.
- `Student 3`: Add learning filters.
- `Student 4`: Connect materials and assignments APIs.
- `Student 5`: Connect submission and grading flows.
- `Student 6`: Test admin, teacher, and student learning flows.
- `Output`: Learning pages working.

### Day 10 - Build tests, results, notices, and tickets

- `Student 1`: Build tests, results, notices, and tickets pages.
- `Student 2`: Add validators.
- `Student 3`: Add result calculator.
- `Student 4`: Add response joins.
- `Student 5`: Implement and connect APIs.
- `Student 6`: Seed and test module data.
- `Output`: Communication and exam modules working.

### Day 11 - Build finance module

- `Student 1`: Build fees, invoices, payments, receipt UI.
- `Student 2`: Add finance validators.
- `Student 3`: Add student fee lookup APIs.
- `Student 4`: Add invoice generation logic.
- `Student 5`: Add portal finance access rules.
- `Student 6`: Implement finance APIs using transactions.
- `Output`: Finance module working.

### Day 12 - Build dashboard, reports, and portal APIs

- `Student 1`: Build dashboard, reports, and portal layouts.
- `Student 2`: Secure dashboard, report, and portal routes.
- `Student 3`: Add academic summary queries.
- `Student 4`: Add attendance and learning summaries.
- `Student 5`: Add result, notice, ticket, and portal APIs.
- `Student 6`: Add finance, dashboard, and report APIs.
- `Output`: Dashboard, reports, and portals backend working.

### Day 13 - Connect dashboard, reports, and portals

- `Student 1`: Connect dashboard, reports, and portals to live APIs.
- `Student 2`: Fix auth and response issues.
- `Student 3`: Fix academic mappings.
- `Student 4`: Fix attendance and learning mappings.
- `Student 5`: Fix result, notice, ticket, and portal access.
- `Student 6`: Fix finance and report issues.
- `Output`: Dashboard, reports, and portals working.

### Day 14 - Full integration fixes and demo data cleanup

- `Student 1`: Add loading, empty, error, spacing, table, modal, badge, and mobile fixes.
- `Student 2`: Clean backend validation, middleware, and response issues.
- `Student 3`: Test institute-to-student flow.
- `Student 4`: Test timetable-to-assignment flow.
- `Student 5`: Test test-to-ticket flow.
- `Student 6`: Test fee-to-receipt flow and reseed final demo data.
- `Output`: Integration issues removed.

### Day 15 - Final verification and submission

- `Student 1`: Run full frontend demo.
- `Student 2`: Run fresh database setup and backend startup.
- `Student 3`: Verify setup, academic, admissions, students, teachers, enrollments.
- `Student 4`: Verify timetable, attendance, materials, assignments.
- `Student 5`: Verify tests, results, notices, tickets, portals.
- `Student 6`: Verify finance, dashboard, reports, Postman collection, setup steps.
- `Output`: Submission-ready coaching institute management system completed.

## 13. Mandatory Build Rules

- Use Sequelize models, migrations, associations, validations, and transactions.
- Use raw SQL only for complex report queries.
- Do not use `sequelize.sync({ force: true })`.
- Do not store plain-text passwords.
- Do not return `password_hash` in API responses.
- Keep model names singular.
- Keep enum values exactly the same in migrations, models, validators, services, and frontend filters.
- Use ES module syntax in every backend file.
- Use transactions for admission confirmation, enrollment creation, attendance creation, assignment grading, result publishing, invoice creation, payment creation, and receipt creation.
- Do not hard-delete master records.
- Check role access on every protected API.

## 14. Final Expected Output

By the end of the project, the team must have:

- working Sequelize models
- working migrations
- working seeders
- correct associations
- ES module Express backend
- role-based authentication
- working backend APIs
- working React frontend
- connected frontend and backend
- institute, academic, admission, timetable, attendance, learning, exam, communication, finance, dashboard, report, and portal modules
- final demo data
- submission-ready project
