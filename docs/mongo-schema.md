# MongoDB Schema Proposal (Collections & Indexes)

## Shared Conventions

-   `_id`: ObjectId
-   Timestamps: `createdAt`, `updatedAt` (Mongoose timestamps)
-   Soft delete where needed: `deletedAt`
-   Response envelope is handled at API layer

## admins

-   Fields: `name`, `email (unique)`, `passwordHash`, `activeStatus`, `roles[]`, `permissions[]`
-   Indexes: `email_1 (unique)`, `roles_1`

## students

-   Fields: `name`, `email (unique)`, `phone (unique, nullable)`, `passwordHash`, `profileImage`, `country`, `countryCode`, `address`, `activeStatus`, `paidExamQuota`, `examsCount`, `sectionId?`, `emailVerifiedAt?`, `phoneVerifiedAt?`
-   Indexes: `email_1 (unique)`, `phone_1 (sparse, unique)`

## roles (optional if not embedding on users)

-   Fields: `name`, `permissions[]`
-   Indexes: `name_1 (unique)`

## permissions (optional)

-   Fields: `name`
-   Indexes: `name_1 (unique)`

## categories

- Fields: `title`, `status`, `details?`

## sections / exam_types / exam_sub_types / groups / levels / subjects / lessons / topics / sub_topics / years

-   Fields: `title|name`, `details?`, `image?`, `status` and FKs as references (e.g., `sectionId` in exam_types)
-   Indexes: `title_1 (unique)`; reference fields as needed (e.g., `sectionId_1`)

## tags

-   Fields: `title`, `status`, `details?`
-   Indexes: `title_1 (unique)`

## packages

-   Fields: `name`, `description?`, `isActive`, `durationDays?`, `price?`, `img?`, `discount?`, `discountType?`, `tagIds: ObjectId[]`, `pdfIds: ObjectId[]`, `category: { sectionId?, examTypeId?, examSubTypeId?, additionalCategoryId? }`
-   Indexes: `isActive_1`, `tagIds_1`, `category.sectionId_1`, `category.examTypeId_1`, `category.examSubTypeId_1`

## pdfs

-   Fields: `title`, `filePath?`, `fileLink?`, `mimeType`, `description?`, `isActive`, `img?`, `pdfable: { type, id }?`
-   Indexes: `isActive_1`, `title_text`

## subscriptions

-   Fields: `studentId`, `packageId`, `expiresAt?`, `isActive`
-   Indexes: `studentId_1`, `packageId_1`, `studentId_1_packageId_1 (unique)`

## pdf_subscriptions

-   Fields: `studentId`, `pdfId`, `expiresAt?`, `isActive`
-   Indexes: `studentId_1`, `pdfId_1`, `studentId_1_pdfId_1 (unique)`

## questions

-   Fields: `title`, `description?`, `images[]?`, `isPaid`, `isFeatured`, `type: 'mcq'|'creative'|'normal'`, `mark`, `status`, `createdBy?`, `editedBy?`, `tags? (string)`,
    -   `classification: { sectionId?, examTypeId?, examSubTypeId?, groupId?, levelId?, subjectId?, lessonId?, topicId?, subTopicId? }`
    -   `mcqOptions[]: { serial?, text, images[]?, isCorrect, description? }` (if type=mcq)
    -   `creativeParts[]: { type: 'a'|'b'|'c'|'d', text, description? }` (if type=creative)
    -   `normalText?: { description }` (if type=normal)
-   Indexes: `type_1`, `status_1`, `classification.sectionId_1`, `classification.examTypeId_1`, `classification.groupId_1`, `title_text`

## model_tests

-   Fields: `packageId`, `title`, `description?`, `startTime`, `endTime`, `isActive`, `passMark`, `fullMark`, `questionIds: ObjectId[]`,
    -   `category: { groupId?, levelId?, subjectId?, lessonId?, topicId?, subTopicId? }`,
    -   `examIds: ObjectId[]`
-   Indexes: `packageId_1`, `isActive_1`, `startTime_1`, `endTime_1`

## examinations

-   Fields: `title`, `description?`, `type`, `isPaid`, `createdBy`, `createdByRole: 'admin'|'student'`, `startTime`, `endTime?`, `studentEndedAt?`, `timeLimit?`, `isNegativeMarkApplicable`,
    -   `classificationIds: { sectionIds[], examTypeIds[], examSubTypeIds[], groupIds[], subjectIds[], levelIds[], lessonIds[], topicIds[], subTopicIds[] }`,
    -   `isOptional?`, `isActive?`, `modelTestId?`, `questionIds: ObjectId[]`, `isReviewed`
-   Indexes: `type_1`, `startTime_1`, `isActive_1`, `modelTestId_1`

## answers

-   Fields: `examinationId`, `studentId`, `type`, `isAnswerSubmitted`, `isExamTimeOut`,
    -   `mcqAnswers[]?`, `creativeAnswers[]?`, `normalAnswers[]?`,
    -   `totalMarks?`, `correctCount?`, `totalQuestionsCount?`, `examStartTime?`, `submissionTime?`, `isSecondTimer?`, `status`, `comments?`, `isReviewed?`
-   Indexes: `examinationId_1`, `studentId_1`, `examinationId_1_studentId_1 (unique)`

## student_payments

-   Fields: `studentId`, `paymentMethod: 'bkash'|'nagad'|'rocket'`, `mobileNumber?`, `transactionId (unique)`, `amount`, `coupon?`, `verified`, `verifiedAt?`, `resourceType: 'pdf'|'package'`, `resourceId`
-   Indexes: `transactionId_1 (unique)`, `studentId_1`, `resourceType_1_resourceId_1`

## exam_quota_subscriptions

-   Fields: `studentId`, `mobileNumber`, `paymentMethod`, `transactionId`, `coupon?`, `verified`, `verifiedAt?`
-   Indexes: `studentId_1`, `transactionId_1`

## galleries

-   Fields: `imagePath`, `imageName`, `imageSize`, `imageFormat`
-   Indexes: `imageName_1`
