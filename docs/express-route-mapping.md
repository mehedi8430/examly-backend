# Express Route Mapping (Laravel → Express)

## Conventions

-   Base path: `/api/v1`
-   Response envelope: `{ status, message, data, status_code }`
-   Middleware: `authJWT`, `requireRole('admin'|'student')`, `rateLimit`, `validate(schema)`

## Admin Public

-   POST `/admin/auth/register` → AdminController.create - `done`
-   POST `/admin/auth/login` → AdminAuthController.login - `done`
-   POST `/admin/image/upload` → GalleryController.upload
-   PUT `/admin/image/update/:id` → GalleryController.update
-   DELETE `/admin/image/delete/:id` → GalleryController.delete
-   GET `/admin/images` → GalleryController.list
-   GET `/admin/check` → HealthController.check

## Admin Protected (authJWT + requireRole('admin'))

-   Profile/Session
    -   GET `/admin/auth/profile` → AdminProfileController.getProfile - `done`
    -   POST `/admin/auth/logout` → AdminAuthController.logout - `done`
-   Admins (self-management)
    -   GET `/admin/admins` → AdminCrudController.list
    -   GET `/admin/admins/:id` → AdminCrudController.get
    -   PUT `/admin/admins/:id` → AdminCrudController.update
    -   DELETE `/admin/admins/:id` → AdminCrudController.remove
    -   PATCH `/admin/admins/:id/toggle-status` → AdminCrudController.toggleStatus
-   Students
    -   GET `/admin/students` → StudentsController.list
    -   POST `/admin/students` → StudentsController.create
    -   GET `/admin/students/:id` → StudentsController.get
    -   PUT `/admin/students/:id` → StudentsController.update
    -   DELETE `/admin/students/:id` → StudentsController.remove
    -   PATCH `/admin/students/:id/status` → StudentsController.changeStatus
-   Packages
    -   GET `/admin/packages` → PackagesController.list
    -   GET `/admin/packages/:id` → PackagesController.get
    -   POST `/admin/packages` → PackagesController.create
    -   PUT `/admin/packages/:id` → PackagesController.update
    -   PATCH `/admin/packages/:id/status` → PackagesController.changeStatus
    -   DELETE `/admin/packages/:id` → PackagesController.remove
    -   POST `/admin/packages/:id/attach-pdf` → PackagesController.attachPdf
    -   POST `/admin/packages/:id/detach-pdf` → PackagesController.detachPdf
    -   GET `/admin/packages/:id/subscribers` → PackagesController.subscribers
-   PDFs
    -   GET `/admin/pdfs` → PdfsController.list
    -   POST `/admin/pdfs` → PdfsController.create
    -   GET `/admin/pdfs/:id` → PdfsController.get
    -   PUT `/admin/pdfs/:id` → PdfsController.update
    -   DELETE `/admin/pdfs/:id` → PdfsController.remove
-   PDF Subscriptions
    -   GET `/admin/pdf-subscriptions` → PdfSubscriptionsController.list
    -   POST `/admin/pdf-subscriptions` → PdfSubscriptionsController.create
    -   GET `/admin/pdf-subscriptions/:id` → PdfSubscriptionsController.get
    -   PUT `/admin/pdf-subscriptions/:id` → PdfSubscriptionsController.update
    -   DELETE `/admin/pdf-subscriptions/:id` → PdfSubscriptionsController.remove
-   Subscriptions
    -   GET `/admin/subscriptions` → SubscriptionsController.list
    -   POST `/admin/subscriptions` → SubscriptionsController.create
    -   GET `/admin/subscriptions/:id` → SubscriptionsController.get
    -   PUT `/admin/subscriptions/:id` → SubscriptionsController.update
    -   DELETE `/admin/subscriptions/:id` → SubscriptionsController.remove
-   Payments
    -   GET `/admin/student-payments` → PaymentsController.list
    -   GET `/admin/student-payments/:id` → PaymentsController.get
    -   DELETE `/admin/student-payments/:id` → PaymentsController.remove
    -   PATCH `/admin/student-payments/:id/status` → PaymentsController.changeStatus
-   Exam Quota Subscriptions
    -   GET `/admin/exam-quota-subscriptions` → ExamQuotaController.list
    -   POST `/admin/exam-quota-subscriptions/:id/verify` → ExamQuotaController.verify
    -   PUT `/admin/:studentId/update-quota` → ExamQuotaController.updateStudentQuota
-   Tags
    -   GET `/admin/tags` → TagsController.list
    -   POST `/admin/tags` → TagsController.create
    -   GET `/admin/tags/:id` → TagsController.get
    -   PUT `/admin/tags/:id` → TagsController.update
    -   DELETE `/admin/tags/:id` → TagsController.remove
-   Questions
    -   POST `/admin/questions/create` → QuestionsManageController.create
    -   PUT `/admin/questions/update/:id` → QuestionsManageController.update
    -   DELETE `/admin/questions/delete-mcq-option/:id` → QuestionsManageController.deleteMcqOption
    -   DELETE `/admin/questions/delete-creative-option/:id` → QuestionsManageController.deleteCreativeOption
    -   DELETE `/admin/questions/delete-question/:id` → QuestionsManageController.deleteQuestion
    -   PATCH `/admin/questions/:id/status` → QuestionsController.changeStatus
    -   GET `/admin/questions/all` → QuestionsController.searchAndFilter
    -   GET `/admin/questions/single/:id` → QuestionsController.get
    -   GET `/admin/questions/mcq` → QuestionsController.listMcq
    -   GET `/admin/questions/mcq/:id` → QuestionsController.getMcq
    -   GET `/admin/questions/creative` → QuestionsController.listCreative
    -   GET `/admin/questions/creative/:id` → QuestionsController.getCreative
    -   POST `/admin/questions/attach` → QuestionableController.attach
    -   POST `/admin/questions/detach` → QuestionableController.detach
    -   GET `/admin/questions/search` → QuestionsController.searchByKeywordAndType
-   Question Categories (taxonomy CRUD via resourceType)
    -   GET `/admin/categories/:resourceType` → QuestionCategoryController.getData
    -   GET `/admin/categories/:resourceType/:id` → QuestionCategoryController.show
    -   POST `/admin/categories/:resourceType` → QuestionCategoryController.store
    -   PUT `/admin/categories/:resourceType/:id` → QuestionCategoryController.update
    -   DELETE `/admin/categories/:resourceType/:id` → QuestionCategoryController.destroy
    -   PATCH `/admin/categories/:resourceType/:id/status` → QuestionCategoryController.changeStatus
    -   POST `/admin/questions/create` → QuestionController.storeQuestion
    -   POST `/admin/questions/mcq/:questionId` → QuestionController.storeMcq
    -   POST `/admin/questions/normal-text/:questionId` → QuestionController.storeNormal
    -   POST `/admin/questions/creative/:questionId` → QuestionController.storeCreative
-   Model Tests
    -   GET `/admin/model-tests` → ModelTestsController.list
    -   POST `/admin/model-tests` → ModelTestsController.create
    -   GET `/admin/model-tests/:id` → ModelTestsController.get
    -   PUT `/admin/model-tests/:id` → ModelTestsController.update
    -   DELETE `/admin/model-tests/:id` → ModelTestsController.remove
    -   PATCH `/admin/model-tests/:id/status` → ModelTestsController.changeStatus
    -   POST `/admin/model-tests/:id/attach-exam` → ModelTestsController.attachExam
    -   POST `/admin/model-tests/:id/detach-exam` → ModelTestsController.detachExam
-   Maintenance
    -   POST `/admin/maintenance/clear-cache` → MaintenanceController.clearCache
    -   POST `/admin/maintenance/optimize` → MaintenanceController.optimize
-   Exam management (admin)
    -   POST `/admin/exam/create/:modelTestId` → ExaminationsController.createFromModelTest
    -   GET `/admin/model-test-exams/:modelTestId` → ExaminationsController.listByModelTest
    -   GET `/admin/mt-submissions/:mtId/:examId` → SubmissionsController.listByExam
    -   GET `/admin/mt-submissions/:mtId/:examId/:studentId` → SubmissionsController.getStudentSubmission
    -   PUT `/admin/mt-submissions/:mtId/:examId/:studentId` → SubmissionsController.updateAnswerReview
    -   PUT `/admin/mt-submissions-review/:mtId/:examId` → SubmissionsController.updateExamReviewStatus
    -   GET `/admin/model-test-exam-result-with-merit/:studentId/:modelTestId` → AnswersController.getStudentResult
    -   GET `/admin/model-test-all-students-exam-result/:modelTestId` → AnswersController.getAllStudentsResult

## Student Public

-   POST `/student/register` → StudentAuthController.register
-   POST `/student/login` → StudentAuthController.login
-   POST `/student/forgot-password` → StudentAuthController.forgotPassword
-   POST `/student/reset-password` → StudentAuthController.resetPassword
-   POST `/student/resend-email-verification` → StudentAuthController.resendEmailVerification
-   GET `/student/packages` → StudentPackagesController.list
-   GET `/student/packages/:id` → StudentPackagesController.get
-   GET `/student/pdfs` → StudentPdfController.list
-   GET `/student/pdfs/:id` → StudentPdfController.get
-   GET `/student/packages/:packageId/model-tests` → StudentModelTestsController.listByPackage
-   GET `/student/model-tests/:id` → StudentModelTestsController.get

## Student Protected (authJWT + requireRole('student'))

-   Profile
    -   POST `/student/verify-email` → StudentAuthController.verifyEmail
    -   GET `/student/profile` → StudentAuthController.getProfile
    -   POST `/student/profile` → StudentAuthController.updateProfile
    -   POST `/student/logout` → StudentAuthController.logout
-   Subscriptions
    -   GET `/student/subscriptions` → StudentSubscriptionsController.list
    -   GET `/student/subscription/:id` → StudentSubscriptionsController.get
    -   GET `/student/pdf-subscriptions` → StudentPdfSubscriptionsController.list
    -   GET `/student/pdf-subscription/:id` → StudentPdfSubscriptionsController.get
-   Payments
    -   POST `/student/pay` → StudentPaymentsController.pay
    -   GET `/student/student-payments` → StudentPaymentsController.list
    -   GET `/student/student-payments/:id` → StudentPaymentsController.get
-   Questions
    -   GET `/student/que/all` → StudentQuestionsController.searchAndFilter
-   Exams (student)
    -   POST `/student/model-test-exam-start` → StudentExamsController.startModelTest
    -   POST `/student/model-test-exam-finish` → StudentExamsController.finishModelTest
    -   GET `/student/model-test-result/:studentId/:modelTestId` → StudentExamsController.getModelTestResult
    -   GET `/student/model-test-exam-result-with-merit/:studentId/:modelTestId` → StudentExamsController.getModelTestResultWithMerit
    -   GET `/student/model-test-all-students-exam-result/:modelTestId` → StudentExamsController.getAllStudentsModelTestResults
    -   POST `/student/exam/start` → ExamsController.start
    -   POST `/student/exam/:examId/finish` → ExamsController.finish
    -   GET `/student/exam-details/:examId` → ExamsController.getById
    -   GET `/student/exams/student/:studentId/:withQuestionList` → ExamsController.getByStudent
    -   GET `/student/exams/all/:withQuestionList` → ExamsController.getAllWithStudents
-   Uploads
    -   POST `/student/answer-files/upload` → AnswerFilesController.upload
    -   GET `/student/answer-files/:examId` → AnswerFilesController.listByExam

## Public Student Category (Unprotected)

-   GET `/student/category/:resourceType` → StudentQuestionCategoryController.getData
-   GET `/student/category/:resourceType/:id` → StudentQuestionCategoryController.show
