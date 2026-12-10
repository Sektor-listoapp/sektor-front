export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
  File: { input: any; output: any; }
};

export type AcademyAttendanceQr = {
  __typename?: 'AcademyAttendanceQr';
  /** Short attendance code (8 chars) that validateAcademyQr also accepts as qrPayload for manual entry */
  code: Scalars['String']['output'];
  courseId: Scalars['String']['output'];
  qrPayload: Scalars['String']['output'];
  studentId: Scalars['String']['output'];
};

export type AcademyCalendarItem = {
  __typename?: 'AcademyCalendarItem';
  courseId: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  modality: AcademyCourseModality;
  requiresQr: Scalars['Boolean']['output'];
  scheduledAt: Scalars['DateTime']['output'];
  title: Scalars['String']['output'];
};

export type AcademyCertificateVerification = {
  __typename?: 'AcademyCertificateVerification';
  certificateCode: Scalars['String']['output'];
  courseId: Scalars['String']['output'];
  courseTitle: Scalars['String']['output'];
  issuedAt: Scalars['DateTime']['output'];
  /** Public web URL of the verification page (FRONTEND_URL based) */
  shareUrl?: Maybe<Scalars['String']['output']>;
  studentName: Scalars['String']['output'];
};

export type AcademyCourse = {
  __typename?: 'AcademyCourse';
  /** Whether the caller can edit or delete the course (Admin: all; AcademyAdmin: only courses they created) */
  canEdit: Scalars['Boolean']['output'];
  certificate?: Maybe<AcademyStudentCertificate>;
  completedModuleIndexes: Array<Scalars['Int']['output']>;
  courseType?: Maybe<AcademyCourseCategory>;
  createdBy?: Maybe<Scalars['ID']['output']>;
  createdByEmail?: Maybe<Scalars['String']['output']>;
  createdByName?: Maybe<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  durationMinutes?: Maybe<Scalars['Int']['output']>;
  enrolledCount: Scalars['Int']['output'];
  finalQuizQuestions?: Maybe<Array<AcademyQuizQuestion>>;
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  /** Teacher/expert profile of the course */
  instructor?: Maybe<AcademyInstructor>;
  instructorId?: Maybe<Scalars['ID']['output']>;
  instructorName?: Maybe<Scalars['String']['output']>;
  level?: Maybe<AcademyCourseLevel>;
  location?: Maybe<Scalars['String']['output']>;
  maxCapacity?: Maybe<Scalars['Int']['output']>;
  modality?: Maybe<AcademyCourseModality>;
  modules?: Maybe<Array<AcademyCourseModule>>;
  passingScore?: Maybe<Scalars['Int']['output']>;
  priceUsd: Scalars['Float']['output'];
  scheduledAt?: Maybe<Scalars['DateTime']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  status: AcademyCourseStatus;
  streamingUrl?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  /** Server-tracked watched seconds per Video module for the calling student (empty for admins) */
  videoProgress: Array<AcademyVideoProgress>;
};

export type AcademyCourseAsset = {
  __typename?: 'AcademyCourseAsset';
  fileUrl: Scalars['String']['output'];
  id: Scalars['String']['output'];
  status: AcademyCourseAssetStatus;
  type: AcademyCourseAssetType;
};

export enum AcademyCourseAssetStatus {
  Pending = 'Pending',
  Uploaded = 'Uploaded'
}

export enum AcademyCourseAssetType {
  CourseAttachment = 'CourseAttachment',
  CourseCover = 'CourseCover',
  CourseVideo = 'CourseVideo'
}

export type AcademyCourseStudent = {
  __typename?: 'AcademyCourseStudent';
  email: Scalars['String']['output'];
  enrolledAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  status: AcademyEnrollmentStatus;
};

export type AcademyCourseAssetUpload = {
  __typename?: 'AcademyCourseAssetUpload';
  assetId: Scalars['String']['output'];
  expiresAt: Scalars['DateTime']['output'];
  fileUrl: Scalars['String']['output'];
  signedUrl: Scalars['String']['output'];
  status: AcademyCourseAssetStatus;
};

export enum AcademyCourseCategory {
  Information = 'Information',
  Training = 'Training',
  Workshop = 'Workshop'
}

export type AcademyCourseEnrollment = {
  __typename?: 'AcademyCourseEnrollment';
  courseId: Scalars['ID']['output'];
  enrolledAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  status: AcademyEnrollmentStatus;
  userId: Scalars['ID']['output'];
};

export enum AcademyCourseLevel {
  Advanced = 'Advanced',
  Basic = 'Basic',
  Intermediate = 'Intermediate'
}

export type AcademyCourseListItem = {
  __typename?: 'AcademyCourseListItem';
  /** Whether the caller can edit or delete the course (Admin: all; AcademyAdmin: only courses they created) */
  canEdit: Scalars['Boolean']['output'];
  courseType?: Maybe<AcademyCourseCategory>;
  createdBy?: Maybe<Scalars['ID']['output']>;
  enrolledCount: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  instructorId?: Maybe<Scalars['ID']['output']>;
  instructorName?: Maybe<Scalars['String']['output']>;
  maxCapacity?: Maybe<Scalars['Int']['output']>;
  modality?: Maybe<AcademyCourseModality>;
  priceUsd: Scalars['Float']['output'];
  slug?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

export enum AcademyCourseModality {
  LiveStreaming = 'LiveStreaming',
  Online = 'Online',
  Presential = 'Presential'
}

export type AcademyCourseModule = {
  __typename?: 'AcademyCourseModule';
  attachmentUrls?: Maybe<Array<Scalars['String']['output']>>;
  content?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  quizQuestions?: Maybe<Array<AcademyQuizQuestion>>;
  title?: Maybe<Scalars['String']['output']>;
  type: AcademyCourseModuleType;
  videoUrl?: Maybe<Scalars['String']['output']>;
};

export type AcademyCourseModuleInput = {
  attachmentUrls?: InputMaybe<Array<Scalars['String']['input']>>;
  content?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  quizQuestions?: InputMaybe<Array<AcademyQuizQuestionInput>>;
  title?: InputMaybe<Scalars['String']['input']>;
  type: AcademyCourseModuleType;
  videoUrl?: InputMaybe<Scalars['String']['input']>;
};

export enum AcademyCourseModuleType {
  Quiz = 'Quiz',
  Text = 'Text',
  Video = 'Video'
}

export type AcademyCoursePaymentQuote = {
  __typename?: 'AcademyCoursePaymentQuote';
  alreadyEnrolled: Scalars['Boolean']['output'];
  amountUsd: Scalars['Float']['output'];
  amountVes: Scalars['Float']['output'];
  canPurchase: Scalars['Boolean']['output'];
  courseId: Scalars['ID']['output'];
  enrollment?: Maybe<AcademyCourseEnrollment>;
  exchangeRate: Scalars['Float']['output'];
  payment?: Maybe<PaymentType>;
  title: Scalars['String']['output'];
};

export type AcademyCoursePaymentResult = {
  __typename?: 'AcademyCoursePaymentResult';
  amountUsd: Scalars['Float']['output'];
  amountVes: Scalars['Float']['output'];
  courseId: Scalars['ID']['output'];
  enrollment?: Maybe<AcademyCourseEnrollment>;
  exchangeRate: Scalars['Float']['output'];
  matched: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  payment: PaymentType;
};

export type AcademyCoursePaymentStatus = {
  __typename?: 'AcademyCoursePaymentStatus';
  courseId: Scalars['ID']['output'];
  enrolled: Scalars['Boolean']['output'];
  enrollmentStatus?: Maybe<AcademyEnrollmentStatus>;
  payment?: Maybe<PaymentType>;
  title: Scalars['String']['output'];
};

export enum AcademyCourseStatus {
  Archived = 'Archived',
  Draft = 'Draft',
  Published = 'Published'
}

export type AcademyDashboard = {
  __typename?: 'AcademyDashboard';
  approvalRate: Scalars['Float']['output'];
  publishedCoursesCount: Scalars['Int']['output'];
  revenueCurrentMonthUsd: Scalars['Float']['output'];
  revenuePreviousMonthUsd: Scalars['Float']['output'];
  revenueTotalUsd: Scalars['Float']['output'];
  topCourses: Array<AcademyDashboardTopCourse>;
  uniqueStudentsCurrentMonth: Scalars['Int']['output'];
  uniqueStudentsPreviousMonth: Scalars['Int']['output'];
  uniqueStudentsTotal: Scalars['Int']['output'];
};

export type AcademyDashboardTopCourse = {
  __typename?: 'AcademyDashboardTopCourse';
  courseId: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  revenueUsd: Scalars['Float']['output'];
  studentCount: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export enum AcademyEnrollmentStatus {
  Active = 'Active',
  Approved = 'Approved',
  Completed = 'Completed',
  Dropped = 'Dropped'
}

/** Academy teacher/expert profile */
export type AcademyInstructor = {
  __typename?: 'AcademyInstructor';
  bio?: Maybe<Scalars['String']['output']>;
  /** Admin: always; AcademyAdmin: only its own profile */
  canEdit: Scalars['Boolean']['output'];
  /** Courses of the instructor (Published only for students) */
  courseCount: Scalars['Int']['output'];
  /** Courses of the instructor: Published for students, every status for Admin/AcademyAdmin */
  courses: Array<AcademyCourseListItem>;
  /** Only returned to Admin/AcademyAdmin callers */
  email?: Maybe<Scalars['String']['output']>;
  /** Short title, e.g. specialty */
  headline?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  photoUrl?: Maybe<Scalars['String']['output']>;
  userId: Scalars['ID']['output'];
};

export type AcademyQuizAnswerInput = {
  /** Answer for TrueFalse questions */
  booleanAnswer?: InputMaybe<Scalars['Boolean']['input']>;
  /** Selected option text for MultipleChoice questions */
  option?: InputMaybe<Scalars['String']['input']>;
  /** Zero-based index of the question */
  questionIndex: Scalars['Int']['input'];
};

export type AcademyQuizQuestion = {
  __typename?: 'AcademyQuizQuestion';
  correctBooleanAnswer?: Maybe<Scalars['Boolean']['output']>;
  correctOption?: Maybe<Scalars['String']['output']>;
  options?: Maybe<Array<Scalars['String']['output']>>;
  title: Scalars['String']['output'];
  type: AcademyQuizQuestionType;
};

export type AcademyQuizQuestionInput = {
  correctBooleanAnswer?: InputMaybe<Scalars['Boolean']['input']>;
  correctOption?: InputMaybe<Scalars['String']['input']>;
  options?: InputMaybe<Array<Scalars['String']['input']>>;
  title: Scalars['String']['input'];
  type: AcademyQuizQuestionType;
};

export enum AcademyQuizQuestionType {
  MultipleChoice = 'MultipleChoice',
  TrueFalse = 'TrueFalse'
}

export type AcademyQuizResult = {
  __typename?: 'AcademyQuizResult';
  /** Set when this submission (or a previous one) issued the certificate */
  certificateCode?: Maybe<Scalars['String']['output']>;
  completedModuleIndexes: Array<Scalars['Int']['output']>;
  correctCount: Scalars['Int']['output'];
  enrollmentStatus: AcademyEnrollmentStatus;
  moduleIndex?: Maybe<Scalars['Int']['output']>;
  passed: Scalars['Boolean']['output'];
  passingScore: Scalars['Int']['output'];
  /** Modules marked as not completed again after a failed module quiz; the student must redo them before retrying. Empty when passed or for the final quiz. */
  resetModuleIndexes: Array<Scalars['Int']['output']>;
  /** Score 0-100 */
  score: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type AcademyStudentCertificate = {
  __typename?: 'AcademyStudentCertificate';
  certificateCode?: Maybe<Scalars['String']['output']>;
  certificateId?: Maybe<Scalars['String']['output']>;
  courseId: Scalars['String']['output'];
  courseTitle: Scalars['String']['output'];
  downloadUrl?: Maybe<Scalars['String']['output']>;
  score?: Maybe<Scalars['Float']['output']>;
  shareUrl?: Maybe<Scalars['String']['output']>;
  studentName: Scalars['String']['output'];
  verified: Scalars['Boolean']['output'];
};

export type AcademyStudentCompletedCourse = {
  __typename?: 'AcademyStudentCompletedCourse';
  courseId: Scalars['String']['output'];
  score?: Maybe<Scalars['Float']['output']>;
  status: AcademyEnrollmentStatus;
  title: Scalars['String']['output'];
};

export type AcademyStudentDetail = {
  __typename?: 'AcademyStudentDetail';
  approvedCoursesCount: Scalars['Int']['output'];
  approvedCoursesRatio: Scalars['Float']['output'];
  averageScore?: Maybe<Scalars['Float']['output']>;
  certificates: Array<AcademyStudentCertificate>;
  completedCourses: Array<AcademyStudentCompletedCourse>;
  email: Scalars['String']['output'];
  enrolledCoursesCount: Scalars['Int']['output'];
  firstEnrolledAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  initials: Scalars['String']['output'];
  name: Scalars['String']['output'];
  studentSinceYear?: Maybe<Scalars['Int']['output']>;
};

export type AcademyStudentSummary = {
  __typename?: 'AcademyStudentSummary';
  approvedCoursesCount: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  initials: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type AcademyVideoProgress = {
  __typename?: 'AcademyVideoProgress';
  /** Whether at least 90% was watched */
  canComplete: Scalars['Boolean']['output'];
  durationSeconds: Scalars['Int']['output'];
  /** Last reported position, for resuming */
  lastPositionSeconds: Scalars['Int']['output'];
  moduleIndex: Scalars['Int']['output'];
  /** watchedSeconds / durationSeconds, 0-100 */
  percent: Scalars['Int']['output'];
  /** Furthest position watched contiguously without skipping */
  watchedSeconds: Scalars['Int']['output'];
};

export type AdEventInputType = {
  adId: Scalars['String']['input'];
  eventType: AdEventType;
};

export enum AdEventType {
  Click = 'Click',
  Impression = 'Impression'
}

export type AddressInputType = {
  cityId: Scalars['Int']['input'];
  countryId: Scalars['Int']['input'];
  placeId?: InputMaybe<Scalars['String']['input']>;
  stateId: Scalars['Int']['input'];
  street: Scalars['String']['input'];
};

export type AddressType = {
  __typename?: 'AddressType';
  city: CityType;
  country: CountryType;
  placeId?: Maybe<Scalars['String']['output']>;
  state: StateType;
  street: Scalars['String']['output'];
};

export type AdminChangeUserTypeInputType = {
  type: OrganizationTypes;
  userId: Scalars['String']['input'];
};

export type AdminDetailField = {
  __typename?: 'AdminDetailField';
  label: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type AdminInvoice = {
  __typename?: 'AdminInvoice';
  failure?: Maybe<Scalars['String']['output']>;
  issuedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Serie-número, p. ej. A-00000123 */
  number?: Maybe<Scalars['String']['output']>;
  /** Pending | Issued | Failed */
  status: Scalars['String']['output'];
  /** HKA page to view/download the PDF */
  url?: Maybe<Scalars['String']['output']>;
};

export type AdminMetrics = {
  __typename?: 'AdminMetrics';
  android: ChannelMetrics;
  /** YYYY-MM-DD, null = since the start */
  from?: Maybe<Scalars['String']['output']>;
  generatedAt: Scalars['DateTime']['output'];
  /** day | month: bucket size of the series */
  granularity: Scalars['String']['output'];
  ios: ChannelMetrics;
  platform: ChannelMetrics;
  /** YYYY-MM-DD (never after today) */
  to: Scalars['String']['output'];
  web: ChannelMetrics;
};

export type AdminPayment = {
  __typename?: 'AdminPayment';
  amountUsd?: Maybe<Scalars['Float']['output']>;
  amountVes?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  details: Array<AdminDetailField>;
  exchangeRate?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  invoice?: Maybe<AdminInvoice>;
  /** Payment method, in Spanish */
  method: Scalars['String']['output'];
  paidAt?: Maybe<Scalars['DateTime']['output']>;
  period?: Maybe<Scalars['String']['output']>;
  plan?: Maybe<Scalars['String']['output']>;
  provider: Scalars['String']['output'];
  purpose?: Maybe<Scalars['String']['output']>;
  reference?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
};

export type AdminSetSubscriptionInput = {
  /** Required for paid plans (Bronze, Gold, Diamond). */
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  organizationId: Scalars['String']['input'];
  period?: InputMaybe<SubscriptionPeriod>;
  plan: SubscriptionPlan;
};

export type AdminSubscriptionDetail = {
  __typename?: 'AdminSubscriptionDetail';
  autoRenew: Scalars['Boolean']['output'];
  details: Array<AdminDetailField>;
  /** Expiry date of the plan */
  endDate?: Maybe<Scalars['DateTime']['output']>;
  gracePeriodEndDate?: Maybe<Scalars['DateTime']['output']>;
  isGracePeriod: Scalars['Boolean']['output'];
  isPaid: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  nextBillingDate?: Maybe<Scalars['DateTime']['output']>;
  organizationId: Scalars['String']['output'];
  payments: Array<AdminPayment>;
  period?: Maybe<Scalars['String']['output']>;
  /** Plan in force today */
  plan: SubscriptionPlan;
  preferredPaymentMethod?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  /** Stored plan, even if expired */
  storedPlan: SubscriptionPlan;
};

export type AdminType = {
  __typename?: 'AdminType';
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  fiscalAddress?: Maybe<FiscalAddressType>;
  group?: Maybe<UserGroups>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  subscription?: Maybe<SubscriptionDetailsType>;
  subscriptionPlan?: Maybe<SubscriptionPlan>;
  verifiedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type AdminUpdateEmailInputType = {
  newEmail: Scalars['String']['input'];
  skipVerification?: InputMaybe<Scalars['Boolean']['input']>;
  userId: Scalars['ID']['input'];
};

/** url opens an external link; deeplink opens an app route. */
export enum AdvertisementActionType {
  Deeplink = 'Deeplink',
  Url = 'Url'
}

export type AdvertisementInputType = {
  actionType?: InputMaybe<AdvertisementActionType>;
  actionValue?: InputMaybe<Scalars['String']['input']>;
  active?: InputMaybe<Scalars['Boolean']['input']>;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  featured?: InputMaybe<Scalars['Boolean']['input']>;
  priority?: InputMaybe<Scalars['Int']['input']>;
  sponsorName: Scalars['String']['input'];
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
};

export type AdvertisementStatsType = {
  __typename?: 'AdvertisementStatsType';
  adId: Scalars['String']['output'];
  clicks: Scalars['Int']['output'];
  impressions: Scalars['Int']['output'];
  /** Distinct signed-in users. */
  uniqueUsers: Scalars['Int']['output'];
};

export type AdvertisementType = {
  __typename?: 'AdvertisementType';
  actionType: AdvertisementActionType;
  actionValue: Scalars['String']['output'];
  active: Scalars['Boolean']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  featured: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  priority: Scalars['Int']['output'];
  sponsorName: Scalars['String']['output'];
  startDate?: Maybe<Scalars['DateTime']['output']>;
  title: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ApplePurchaseResultType = {
  __typename?: 'ApplePurchaseResultType';
  message: Scalars['String']['output'];
  payment?: Maybe<PaymentType>;
  subscription?: Maybe<SubscriptionDetailsType>;
  success: Scalars['Boolean']['output'];
};

/** Auto coverages options */
export enum AutoCoverages {
  BasicThirdPartyLiability = 'BasicThirdPartyLiability',
  BasicThirdPartyLiabilityPlusTowingService = 'BasicThirdPartyLiabilityPlusTowingService',
  ComprehensiveCoverage = 'ComprehensiveCoverage',
  TotalLossCoverage = 'TotalLossCoverage'
}

export type AutoQuoteInputType = {
  cityId: Scalars['Int']['input'];
  comments?: InputMaybe<Scalars['String']['input']>;
  coverage: AutoCoverages;
  customer: QuoteCustomerInputType;
  id?: InputMaybe<Scalars['String']['input']>;
  make: Scalars['String']['input'];
  model: Scalars['String']['input'];
  organizationId: Scalars['String']['input'];
  usageType: AutoUsageTypes;
  version: Scalars['String']['input'];
  year: Scalars['Int']['input'];
};

export type AutoQuoteType = {
  __typename?: 'AutoQuoteType';
  city: QuoteCityType;
  comments?: Maybe<Scalars['String']['output']>;
  coverage: AutoCoverages;
  createdAt: Scalars['DateTime']['output'];
  customer: QuoteCustomerType;
  id: Scalars['String']['output'];
  lineOfBusiness: QuoteLineOfBusiness;
  make: Scalars['String']['output'];
  model: Scalars['String']['output'];
  organization: PublicOrganizationType;
  rating?: Maybe<Scalars['Float']['output']>;
  read: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
  usageType: AutoUsageTypes;
  version: Scalars['String']['output'];
  year: Scalars['Int']['output'];
};

/** Auto usage types */
export enum AutoUsageTypes {
  Cargo = 'Cargo',
  Motorcycle = 'Motorcycle',
  Personal = 'Personal',
  Pickup = 'Pickup',
  Rustic = 'Rustic'
}

export type BankType = {
  __typename?: 'BankType';
  code: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type BasePublicOrganizationType = {
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  socialMediaLinks: Array<SocialMediaLinkType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type BatchClientLogoFileUpdateInputType = {
  clientIds: Array<Scalars['String']['input']>;
  organizationId: Scalars['String']['input'];
};

export type BatchClientLogoUpdateInputType = {
  clientUpdates: Array<ClientLogoUpdateInputType>;
  organizationId: Scalars['String']['input'];
};

export type BrokerageSocietyContactInputType = {
  email?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  position: Scalars['String']['input'];
};

export type BrokerageSocietyContactType = {
  __typename?: 'BrokerageSocietyContactType';
  email: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  position: Scalars['String']['output'];
};

export type BrokerageSocietyFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  experienceRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type BrokerageSocietyInputType = {
  allies: Array<Scalars['String']['input']>;
  clients: Array<OrganizationClientInputType>;
  contact: BrokerageSocietyContactInputType;
  coverageStates: Array<Scalars['Float']['input']>;
  foundationYear: Scalars['Float']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  identification?: InputMaybe<Scalars['String']['input']>;
  insuranceCompanies: Array<Scalars['String']['input']>;
  license: Scalars['String']['input'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  modality: OrganizationModality;
  name: Scalars['String']['input'];
  offices: Array<OrganizationOfficeInputType>;
  recognitions: Array<RecognitionInputType>;
  socialMediaLinks: Array<SocialMediaLinkInputType>;
  type: OrganizationTypes;
  workTeam: Array<BrokerageSocietyTeamMemberInputType>;
};

export type BrokerageSocietyPaginatedType = {
  __typename?: 'BrokerageSocietyPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<BrokerageSocietyType>>;
  pages: Scalars['Int']['output'];
};

export type BrokerageSocietyTeamMemberInputType = {
  organization: Scalars['String']['input'];
  position: Scalars['String']['input'];
};

export type BrokerageSocietyTeamMemberType = {
  __typename?: 'BrokerageSocietyTeamMemberType';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  organization: PublicOrganizationType;
  photoUrl?: Maybe<Scalars['String']['output']>;
  position: Scalars['String']['output'];
};

export type BrokerageSocietyType = BasePublicOrganizationType & {
  __typename?: 'BrokerageSocietyType';
  allies: Array<PublicOrganizationType>;
  clients: Array<OrganizationClientType>;
  contact: BrokerageSocietyContactType;
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  insuranceCompanies: Array<InsuranceCompanyType>;
  isActive: Scalars['Boolean']['output'];
  license: Scalars['String']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  offices: Array<OrganizationOfficeType>;
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  recognitions: Array<RecognitionType>;
  socialMediaLinks: Array<SocialMediaLinkType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
  workTeam: Array<BrokerageSocietyTeamMemberType>;
};

export type CalendarEventType = {
  __typename?: 'CalendarEventType';
  createdAt: Scalars['DateTime']['output'];
  date: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['ID']['output'];
};

export type ChangeOrganizationFeatureInputType = {
  featureKey: OrganizationFeatures;
  id: Scalars['String']['input'];
};

export type ChangeOrganizationPlanInputType = {
  id: Scalars['String']['input'];
  plan: OrganizationPlans;
};

export type ChangeOrganizationVisibilityInputType = {
  id: Scalars['String']['input'];
  isActive: Scalars['Boolean']['input'];
};

export type ChannelMetrics = {
  __typename?: 'ChannelMetrics';
  available: Scalars['Boolean']['output'];
  breakdowns: Array<MetricBreakdown>;
  channel: Scalars['String']['output'];
  error?: Maybe<Scalars['String']['output']>;
  kpis: Array<MetricKpi>;
  notes: Array<Scalars['String']['output']>;
  series: Array<MetricSeries>;
  updatedAt: Scalars['DateTime']['output'];
};

export type CityType = {
  __typename?: 'CityType';
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};

export type ClientLogoUpdateInputType = {
  clientId: Scalars['String']['input'];
  logoUrl?: InputMaybe<Scalars['String']['input']>;
};

export enum ClinicOrder {
  Current = 'Current'
}

export type ConfirmAcademyCourseAssetUploadInput = {
  assetId: Scalars['String']['input'];
};

export type ConfirmAcademyCourseMobilePaymentInput = {
  amountVes?: InputMaybe<Scalars['Float']['input']>;
  bankCode: Scalars['String']['input'];
  courseId: Scalars['ID']['input'];
  payerDocument: Scalars['String']['input'];
  payerPhone?: InputMaybe<Scalars['String']['input']>;
  paymentId?: InputMaybe<Scalars['ID']['input']>;
  reference: Scalars['String']['input'];
};

export type ConfirmImmediateDebitInputType = {
  holderName: Scalars['String']['input'];
  otp: Scalars['String']['input'];
  paymentId: Scalars['ID']['input'];
};

export type ConfirmMobilePaymentInputType = {
  amountVes?: InputMaybe<Scalars['Float']['input']>;
  bankCode: Scalars['String']['input'];
  payerDocument: Scalars['String']['input'];
  payerPhone: Scalars['String']['input'];
  paymentId?: InputMaybe<Scalars['ID']['input']>;
  period: SubscriptionPeriod;
  plan: SubscriptionPlan;
  reference: Scalars['String']['input'];
};

export type ConfirmMobilePaymentResultType = {
  __typename?: 'ConfirmMobilePaymentResultType';
  matched: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  payment: PaymentType;
};

export type CountryType = {
  __typename?: 'CountryType';
  code: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  states: Array<StateType>;
};

export type CreateAcademyCourseInput = {
  courseType: AcademyCourseCategory;
  description: Scalars['String']['input'];
  durationMinutes?: InputMaybe<Scalars['Int']['input']>;
  finalQuizQuestions?: InputMaybe<Array<AcademyQuizQuestionInput>>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  /** Admin: instructor chosen from academyInstructors. Ignored for AcademyAdmin (always its own profile). */
  instructorId?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<AcademyCourseLevel>;
  location?: InputMaybe<Scalars['String']['input']>;
  maxCapacity?: InputMaybe<Scalars['Int']['input']>;
  modality: AcademyCourseModality;
  modules?: InputMaybe<Array<AcademyCourseModuleInput>>;
  passingScore?: InputMaybe<Scalars['Int']['input']>;
  priceUsd: Scalars['Float']['input'];
  scheduledAt?: InputMaybe<Scalars['DateTime']['input']>;
  streamingUrl?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type CreateAcademyInstructorInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  /** Login email. A new AcademyAdmin user is created and invited to set its password; an existing AcademyAdmin/Admin user is linked. */
  email: Scalars['String']['input'];
  headline?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  /** Alternative to the photo upload argument */
  photoUrl?: InputMaybe<Scalars['String']['input']>;
};

export type CreateCalendarEventInput = {
  date: Scalars['DateTime']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type CreateModuleInputType = {
  applicablePlans: Array<SubscriptionPlan>;
  description?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  latest?: InputMaybe<Scalars['Boolean']['input']>;
  order?: InputMaybe<Scalars['Int']['input']>;
  parentId?: InputMaybe<Scalars['ID']['input']>;
  title: Scalars['String']['input'];
};

export type CreateSurveyInputType = {
  description?: InputMaybe<Scalars['String']['input']>;
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  notificationType?: InputMaybe<SurveyNotificationType>;
  questions: Array<SurveyQuestionInputType>;
  target: SurveyTargetConfigInputType;
  title: Scalars['String']['input'];
};

/** Supported currencies */
export enum Currency {
  Usd = 'USD',
  Ves = 'VES'
}

export type CustomerInputType = {
  birthdate?: InputMaybe<Scalars['DateTime']['input']>;
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  id?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  sex: Sexes;
};

export type CustomerType = {
  __typename?: 'CustomerType';
  birthdate?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  fiscalAddress?: Maybe<FiscalAddressType>;
  group: UserGroups;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  sex: Sexes;
  subscription?: Maybe<SubscriptionDetailsType>;
  subscriptionPlan?: Maybe<SubscriptionPlan>;
  verifiedAt?: Maybe<Scalars['DateTime']['output']>;
};

/** Days of the week */
export enum DayOfWeek {
  Friday = 'Friday',
  Monday = 'Monday',
  Saturday = 'Saturday',
  Sunday = 'Sunday',
  Thursday = 'Thursday',
  Tuesday = 'Tuesday',
  Wednesday = 'Wednesday'
}

export type DirectDebitBillingDataInputType = {
  bankCode: Scalars['String']['input'];
  cedula: Scalars['String']['input'];
  holderName: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export enum EntityType {
  Organization = 'Organization'
}

export enum EventType {
  Click = 'Click',
  View = 'View'
}

export type ExchangeRateType = {
  __typename?: 'ExchangeRateType';
  from: Scalars['String']['output'];
  rate: Scalars['Float']['output'];
  timestamp: Scalars['DateTime']['output'];
  to: Scalars['String']['output'];
};

export type ExclusiveAgentFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  ageRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  experienceRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  sex?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type ExclusiveAgentInputType = {
  address?: InputMaybe<AddressInputType>;
  allies: Array<Scalars['String']['input']>;
  birthDate?: InputMaybe<Scalars['DateTime']['input']>;
  clients: Array<OrganizationClientInputType>;
  coverageStates: Array<Scalars['Float']['input']>;
  foundationYear: Scalars['Float']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  identification?: InputMaybe<Scalars['String']['input']>;
  insuranceCompanies: Array<Scalars['String']['input']>;
  license: Scalars['String']['input'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  modality: OrganizationModality;
  name: Scalars['String']['input'];
  offices: Array<OrganizationOfficeInputType>;
  phone?: InputMaybe<Scalars['String']['input']>;
  recognitions: Array<RecognitionInputType>;
  sex: Sexes;
  socialMediaLinks: Array<SocialMediaLinkInputType>;
  studies: Array<StudyInputType>;
  type: OrganizationTypes;
};

export type ExclusiveAgentPaginatedType = {
  __typename?: 'ExclusiveAgentPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<ExclusiveAgentType>>;
  pages: Scalars['Int']['output'];
};

export type ExclusiveAgentType = BasePublicOrganizationType & {
  __typename?: 'ExclusiveAgentType';
  address?: Maybe<AddressType>;
  allies: Array<PublicOrganizationType>;
  birthDate?: Maybe<Scalars['DateTime']['output']>;
  clients: Array<OrganizationClientType>;
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  insuranceCompanies: Array<InsuranceCompanyType>;
  isActive: Scalars['Boolean']['output'];
  license: Scalars['String']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  offices: Array<OrganizationOfficeType>;
  phone?: Maybe<Scalars['String']['output']>;
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  recognitions: Array<RecognitionType>;
  sex: Sexes;
  socialMediaLinks: Array<SocialMediaLinkType>;
  studies: Array<StudyType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type FeedbackType = {
  __typename?: 'FeedbackType';
  content: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
};

export type FileTemplateType = {
  __typename?: 'FileTemplateType';
  /** Base64 encoded file data */
  data: Scalars['String']['output'];
  /** File name */
  name: Scalars['String']['output'];
  /** File type */
  type: Scalars['String']['output'];
};

export type FiscalAddressInputType = {
  cityId: Scalars['Int']['input'];
  countryId: Scalars['Int']['input'];
  reference?: InputMaybe<Scalars['String']['input']>;
  stateId: Scalars['Int']['input'];
  street: Scalars['String']['input'];
};

export type FiscalAddressType = {
  __typename?: 'FiscalAddressType';
  city: CityType;
  country: CountryType;
  reference?: Maybe<Scalars['String']['output']>;
  state: StateType;
  street: Scalars['String']['output'];
};

export type GenerateAcademyAttendanceQrInput = {
  courseId: Scalars['String']['input'];
  studentId: Scalars['String']['input'];
};

export type HealthQuoteInputType = {
  cityId: Scalars['Int']['input'];
  comments?: InputMaybe<Scalars['String']['input']>;
  customer: QuoteCustomerInputType;
  dateOfBirth: Scalars['String']['input'];
  dental: Scalars['Boolean']['input'];
  funeral: Scalars['Boolean']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  maternity: Scalars['Boolean']['input'];
  organizationId: Scalars['String']['input'];
  primaryCare: Scalars['Boolean']['input'];
  upToInsuranceAmount: Scalars['Int']['input'];
  vision: Scalars['Boolean']['input'];
};

export type HealthQuoteType = {
  __typename?: 'HealthQuoteType';
  city: QuoteCityType;
  comments?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  customer: QuoteCustomerType;
  dateOfBirth: Scalars['String']['output'];
  dental: Scalars['Boolean']['output'];
  funeral: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  lineOfBusiness: QuoteLineOfBusiness;
  maternity: Scalars['Boolean']['output'];
  organization: PublicOrganizationType;
  primaryCare: Scalars['Boolean']['output'];
  rating?: Maybe<Scalars['Float']['output']>;
  read: Scalars['Boolean']['output'];
  upToInsuranceAmount: Scalars['Int']['output'];
  updatedAt: Scalars['DateTime']['output'];
  vision: Scalars['Boolean']['output'];
};

export type ImmediateDebitBillingDataInputType = {
  bankCode: Scalars['String']['input'];
  cedula: Scalars['String']['input'];
  holderName: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export type InitiateAcademyCourseImmediateDebitInput = {
  billingData: ImmediateDebitBillingDataInputType;
  courseId: Scalars['ID']['input'];
};

export type InitiateDirectDebitInputType = {
  autoRenew: Scalars['Boolean']['input'];
  billingData: DirectDebitBillingDataInputType;
  period: SubscriptionPeriod;
  plan: SubscriptionPlan;
};

export type InitiateImmediateDebitInputType = {
  billingData: ImmediateDebitBillingDataInputType;
  period: SubscriptionPeriod;
  plan: SubscriptionPlan;
};

export type InitiatePaymentResultType = {
  __typename?: 'InitiatePaymentResultType';
  amountUsd: Scalars['Float']['output'];
  amountVes: Scalars['Float']['output'];
  exchangeRate: Scalars['Float']['output'];
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  payment: PaymentType;
};

export type InsuranceBrokerFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  ageRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  experienceRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  sex?: InputMaybe<Sexes>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type InsuranceBrokerInputType = {
  address?: InputMaybe<AddressInputType>;
  allies: Array<Scalars['String']['input']>;
  birthDate?: InputMaybe<Scalars['DateTime']['input']>;
  clients: Array<OrganizationClientInputType>;
  coverageStates: Array<Scalars['Float']['input']>;
  foundationYear: Scalars['Float']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  identification?: InputMaybe<Scalars['String']['input']>;
  insuranceCompanies: Array<Scalars['String']['input']>;
  license: Scalars['String']['input'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  modality: OrganizationModality;
  name: Scalars['String']['input'];
  offices: Array<OrganizationOfficeInputType>;
  phone?: InputMaybe<Scalars['String']['input']>;
  recognitions: Array<RecognitionInputType>;
  sex: Sexes;
  socialMediaLinks: Array<SocialMediaLinkInputType>;
  studies: Array<StudyInputType>;
  type: OrganizationTypes;
};

export type InsuranceBrokerPaginatedType = {
  __typename?: 'InsuranceBrokerPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<InsuranceBrokerType>>;
  pages: Scalars['Int']['output'];
};

export type InsuranceBrokerType = BasePublicOrganizationType & {
  __typename?: 'InsuranceBrokerType';
  address?: Maybe<AddressType>;
  allies: Array<PublicOrganizationType>;
  birthDate?: Maybe<Scalars['DateTime']['output']>;
  clients: Array<OrganizationClientType>;
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  insuranceCompanies: Array<InsuranceCompanyType>;
  isActive: Scalars['Boolean']['output'];
  license: Scalars['String']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  offices: Array<OrganizationOfficeType>;
  phone?: Maybe<Scalars['String']['output']>;
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  recognitions: Array<RecognitionType>;
  sex: Sexes;
  socialMediaLinks: Array<SocialMediaLinkType>;
  studies: Array<StudyType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type InsuranceCompanyContactInputType = {
  name: Scalars['String']['input'];
};

export type InsuranceCompanyContactType = {
  __typename?: 'InsuranceCompanyContactType';
  name: Scalars['String']['output'];
};

export type InsuranceCompanyFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  experienceRange?: InputMaybe<Array<Scalars['Float']['input']>>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  subtype?: InputMaybe<InsuranceCompanySubtype>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type InsuranceCompanyInputType = {
  contact: InsuranceCompanyContactInputType;
  coverageStates: Array<Scalars['Float']['input']>;
  foundationYear: Scalars['Float']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  identification?: InputMaybe<Scalars['String']['input']>;
  license: Scalars['String']['input'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  modality: OrganizationModality;
  motto?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  offices: Array<OrganizationOfficeInputType>;
  socialMediaLinks: Array<SocialMediaLinkInputType>;
  subtype?: InputMaybe<InsuranceCompanySubtype>;
  suppliers?: Array<Scalars['String']['input']>;
  type: OrganizationTypes;
};

export type InsuranceCompanyPaginatedType = {
  __typename?: 'InsuranceCompanyPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<InsuranceCompanyType>>;
  pages: Scalars['Int']['output'];
};

export enum InsuranceCompanySubtype {
  Cooperatives = 'Cooperatives',
  Insurtech = 'Insurtech',
  PrepaidMedicine = 'PrepaidMedicine',
  Standard = 'Standard'
}

export type InsuranceCompanyType = BasePublicOrganizationType & {
  __typename?: 'InsuranceCompanyType';
  contact: InsuranceCompanyContactType;
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  license?: Maybe<Scalars['String']['output']>;
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  motto?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  offices: Array<OrganizationOfficeType>;
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  socialMediaLinks: Array<SocialMediaLinkType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  subtype: InsuranceCompanySubtype;
  suppliers: Array<SupplierType>;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type LoginInputType = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type LoginResponseType = {
  __typename?: 'LoginResponseType';
  refreshToken: Scalars['String']['output'];
  token: Scalars['String']['output'];
  user: UserType;
};

export type MetricBreakdown = {
  __typename?: 'MetricBreakdown';
  items: Array<MetricBreakdownItem>;
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
};

export type MetricBreakdownItem = {
  __typename?: 'MetricBreakdownItem';
  label: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type MetricKpi = {
  __typename?: 'MetricKpi';
  /** number | percent (0-1) | duration (seconds) | currency (USD) */
  format: Scalars['String']['output'];
  hint?: Maybe<Scalars['String']['output']>;
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type MetricPoint = {
  __typename?: 'MetricPoint';
  /** YYYY-MM */
  period: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type MetricSeries = {
  __typename?: 'MetricSeries';
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
  points: Array<MetricPoint>;
};

export type ModuleFileType = {
  __typename?: 'ModuleFileType';
  _id: Scalars['ID']['output'];
  contentType: Scalars['String']['output'];
  fileName: Scalars['String']['output'];
  fileUrl: Scalars['String']['output'];
  originalName: Scalars['String']['output'];
  size: Scalars['Float']['output'];
  uploadedAt: Scalars['DateTime']['output'];
  uploadedBy: Scalars['ID']['output'];
};

export type ModuleFilterInputType = {
  applicablePlans?: InputMaybe<Array<SubscriptionPlan>>;
  parentId?: InputMaybe<Scalars['ID']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
};

export type ModuleType = {
  __typename?: 'ModuleType';
  _id: Scalars['ID']['output'];
  applicablePlans: Array<SubscriptionPlan>;
  children?: Maybe<Array<ModuleType>>;
  createdAt: Scalars['DateTime']['output'];
  createdBy: Scalars['ID']['output'];
  description?: Maybe<Scalars['String']['output']>;
  files: Array<ModuleFileType>;
  icon?: Maybe<Scalars['String']['output']>;
  latest?: Maybe<Scalars['Boolean']['output']>;
  order?: Maybe<Scalars['Int']['output']>;
  parent?: Maybe<ModuleType>;
  parentId?: Maybe<Scalars['ID']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  updatedBy: Scalars['ID']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  adminChangeUserType: OrganizationType;
  adminDeleteUser: Scalars['Boolean']['output'];
  /** Admin: move an organization to a plan. Paid plans need endDate; when it passes the plan drops to Free. */
  adminSetSubscription: AdminSubscriptionDetail;
  adminUpdateUserEmail: UpdateEmailResponseType;
  batchUpdateExclusiveAgentClientLogos: ExclusiveAgentType;
  batchUpdateExclusiveAgentClientLogosWithFiles: ExclusiveAgentType;
  batchUpdateInsuranceBrokerClientLogos: InsuranceBrokerType;
  batchUpdateInsuranceBrokerClientLogosWithFiles: InsuranceBrokerType;
  changeNewsVisibility?: Maybe<NewsType>;
  changeOrganizationFeature: PublicOrganizationType;
  changeOrganizationPlan: OrganizationType;
  changeOrganizationVisibility: OrganizationType;
  /** Marks a Text/Video module as completed. With ACADEMY_STRICT_PROGRESS=true it rejects Quiz modules (use submitAcademyQuiz), requires 90% watched videos and sequential order. */
  completeAcademyLesson: Scalars['Boolean']['output'];
  confirmAcademyCourseAssetUpload: AcademyCourseAsset;
  confirmAcademyCourseImmediateDebit: AcademyCoursePaymentResult;
  confirmAcademyCourseMobilePayment: AcademyCoursePaymentResult;
  /** Step 2: Confirm immediate debit with OTP code. */
  confirmImmediateDebit: InitiatePaymentResultType;
  /** Confirm Pago Móvil after R4 notification evidence exists. */
  confirmMobilePayment: ConfirmMobilePaymentResultType;
  createAcademyCourse: AcademyCourse;
  /** Admin: registers a teacher/expert. Creates an AcademyAdmin user for the email and emails it an invitation to set its password. */
  createAcademyInstructor: AcademyInstructor;
  createAdvertisement: AdvertisementType;
  createCalendarEvent: CalendarEventType;
  createModule: ModuleType;
  createNews: NewsType;
  createSurvey: SurveyType;
  createTracking: TrackingType;
  deleteAcademyCourse: Scalars['Boolean']['output'];
  /** Admin only: moves a student from a course to another; they start the target course from zero */
  moveAcademyCourseStudent: Scalars['Boolean']['output'];
  /** Admin only: removes a student's enrollment from a course */
  removeAcademyCourseStudent: Scalars['Boolean']['output'];
  /** Admin: deletes a profile without courses. The user account is kept. */
  deleteAcademyInstructor: Scalars['Boolean']['output'];
  deleteAdvertisement: Scalars['Boolean']['output'];
  deleteFileFromModule: ModuleType;
  deleteModule: Scalars['Boolean']['output'];
  deleteMyAccount: Scalars['Boolean']['output'];
  deleteNews: Scalars['Boolean']['output'];
  deleteOrganization: Scalars['Boolean']['output'];
  deleteSurvey: Scalars['Boolean']['output'];
  deleteTracking: Scalars['Boolean']['output'];
  generateAcademyAttendanceQr: AcademyAttendanceQr;
  getModuleUploadUrl: UploadFileSignedUrlResponse;
  /** Start a one-time Academy course payment with immediate debit. */
  initiateAcademyCourseImmediateDebit: OtpResultType;
  /** Process direct debit payment with optional auto-renewal. */
  initiateDirectDebit: InitiatePaymentResultType;
  /** Step 1: Initiate immediate debit. Sends OTP to customer phone. */
  initiateImmediateDebit: OtpResultType;
  login: LoginResponseType;
  markAllNotificationsAsRead: Scalars['Int']['output'];
  markAsRead?: Maybe<QuoteType>;
  markNotificationAsRead?: Maybe<NotificationType>;
  refreshToken: Scalars['String']['output'];
  registerAsBrokerageSociety: RegisterAsOrganizationResponseType;
  registerAsCustomer: RegisterAsCustomerResponseType;
  registerAsExclusiveAgent: RegisterAsOrganizationResponseType;
  registerAsInsuranceBroker: RegisterAsOrganizationResponseType;
  registerAsInsuranceCompany: RegisterAsOrganizationResponseType;
  registerAsOther: RegisterAsOrganizationResponseType;
  registerAsSupplier: RegisterAsOrganizationResponseType;
  registerDevice: Scalars['Boolean']['output'];
  /** Video playback heartbeat (send every ~10s while playing). Only real-time contiguous playback increases watchedSeconds. */
  reportAcademyVideoProgress: AcademyVideoProgress;
  requestAcademyCourseAssetUpload: AcademyCourseAssetUpload;
  requestAutoQuote: AutoQuoteType;
  requestHealthQuote: HealthQuoteType;
  requestOtherQuote: OtherQuoteType;
  requestPropertyQuote: PropertyQuoteType;
  /** Admin: resends the "create your password" invitation email */
  resendAcademyInstructorInvite: Scalars['Boolean']['output'];
  saveAutoQuote: AutoQuoteType;
  saveHealthQuote: HealthQuoteType;
  saveOtherQuote: OtherQuoteType;
  savePropertyQuote: PropertyQuoteType;
  sendPasswordResetRequest: Scalars['Boolean']['output'];
  sendVerificationEmail: Scalars['Boolean']['output'];
  startAcademyCourse: Scalars['Boolean']['output'];
  /** Grades a Quiz module (moduleIndex) or the course final quiz (moduleIndex omitted) on the server. Passing a module quiz completes the module; passing the final quiz approves the enrollment and issues the certificate. */
  submitAcademyQuiz: AcademyQuizResult;
  submitFeedback: FeedbackType;
  submitNews: NewsType;
  submitSurveyResponse: SurveyResponseType;
  /** Returns how many events were stored. */
  trackAdEvents: Scalars['Int']['output'];
  unregisterDevice: Scalars['Boolean']['output'];
  updateAcademyCourse: AcademyCourse;
  /** Admin: any profile; AcademyAdmin: only its own */
  updateAcademyInstructor: AcademyInstructor;
  updateAdvertisement: AdvertisementType;
  updateBrokerageSociety: BrokerageSocietyType;
  updateCalendarEvent: CalendarEventType;
  updateCustomer: CustomerType;
  updateEmail: UpdateEmailResponseType;
  updateExclusiveAgent: ExclusiveAgentType;
  updateExclusiveAgentClientLogo: ExclusiveAgentType;
  updateInsuranceBroker: InsuranceBrokerType;
  updateInsuranceBrokerClientLogo: InsuranceBrokerType;
  updateInsuranceCompany: InsuranceCompanyType;
  updateModule: ModuleType;
  updateModuleOrder: ModuleType;
  /** Saves the authenticated user's fiscal address (any user group). Used for HKA fiscal invoices. */
  updateMyFiscalAddress: UserType;
  updateNews?: Maybe<NewsType>;
  updateNotificationPreferences: NotificationPreferencesType;
  updateOrganizationFiscalAddress: OrganizationType;
  updateOrganizationLogo: OrganizationType;
  updatePassword: Scalars['Boolean']['output'];
  /** Admin: Update subscription price and details */
  updateSubscriptionPrice: SubscriptionPriceType;
  updateSupplier: SupplierType;
  updateSurvey: SurveyType;
  updateTracking?: Maybe<TrackingType>;
  uploadOfficesTemplate: Array<UploadFileTemplateResult>;
  uploadOrganizationTemplate: Array<UploadFileTemplateResult>;
  validateAcademyQr: ValidateAcademyQrResult;
  /** Validate an Apple In-App Purchase transaction from StoreKit 2 */
  validateApplePurchase: ApplePurchaseResultType;
};


export type MutationAdminChangeUserTypeArgs = {
  input: AdminChangeUserTypeInputType;
};


export type MutationAdminDeleteUserArgs = {
  userId: Scalars['String']['input'];
};


export type MutationAdminSetSubscriptionArgs = {
  input: AdminSetSubscriptionInput;
};


export type MutationAdminUpdateUserEmailArgs = {
  input: AdminUpdateEmailInputType;
};


export type MutationBatchUpdateExclusiveAgentClientLogosArgs = {
  input: BatchClientLogoUpdateInputType;
};


export type MutationBatchUpdateExclusiveAgentClientLogosWithFilesArgs = {
  files?: InputMaybe<Array<Scalars['File']['input']>>;
  input: BatchClientLogoFileUpdateInputType;
};


export type MutationBatchUpdateInsuranceBrokerClientLogosArgs = {
  input: BatchClientLogoUpdateInputType;
};


export type MutationBatchUpdateInsuranceBrokerClientLogosWithFilesArgs = {
  files?: InputMaybe<Array<Scalars['File']['input']>>;
  input: BatchClientLogoFileUpdateInputType;
};


export type MutationChangeNewsVisibilityArgs = {
  id: Scalars['String']['input'];
  visibility: Scalars['String']['input'];
};


export type MutationChangeOrganizationFeatureArgs = {
  input: ChangeOrganizationFeatureInputType;
};


export type MutationChangeOrganizationPlanArgs = {
  input: ChangeOrganizationPlanInputType;
};


export type MutationChangeOrganizationVisibilityArgs = {
  input: ChangeOrganizationVisibilityInputType;
};


export type MutationCompleteAcademyLessonArgs = {
  courseId: Scalars['String']['input'];
  moduleIndex: Scalars['Int']['input'];
};


export type MutationConfirmAcademyCourseAssetUploadArgs = {
  input: ConfirmAcademyCourseAssetUploadInput;
};


export type MutationConfirmAcademyCourseImmediateDebitArgs = {
  input: ConfirmImmediateDebitInputType;
};


export type MutationConfirmAcademyCourseMobilePaymentArgs = {
  input: ConfirmAcademyCourseMobilePaymentInput;
};


export type MutationConfirmImmediateDebitArgs = {
  input: ConfirmImmediateDebitInputType;
};


export type MutationConfirmMobilePaymentArgs = {
  input: ConfirmMobilePaymentInputType;
};


export type MutationCreateAcademyCourseArgs = {
  coverPhoto?: InputMaybe<Scalars['File']['input']>;
  input: CreateAcademyCourseInput;
};


export type MutationCreateAcademyInstructorArgs = {
  input: CreateAcademyInstructorInput;
  photo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationCreateAdvertisementArgs = {
  image?: InputMaybe<Scalars['File']['input']>;
  input: AdvertisementInputType;
};


export type MutationCreateCalendarEventArgs = {
  input: CreateCalendarEventInput;
};


export type MutationCreateModuleArgs = {
  input: CreateModuleInputType;
};


export type MutationCreateNewsArgs = {
  input: NewsInputType;
  photo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationCreateSurveyArgs = {
  input: CreateSurveyInputType;
};


export type MutationCreateTrackingArgs = {
  input: TrackingInputType;
};


export type MutationMoveAcademyCourseStudentArgs = {
  courseId: Scalars['String']['input'];
  studentId: Scalars['String']['input'];
  targetCourseId: Scalars['String']['input'];
};


export type MutationRemoveAcademyCourseStudentArgs = {
  courseId: Scalars['String']['input'];
  studentId: Scalars['String']['input'];
};


export type MutationDeleteAcademyCourseArgs = {
  force?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['String']['input'];
};


export type MutationDeleteAcademyInstructorArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteAdvertisementArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteFileFromModuleArgs = {
  fileId: Scalars['ID']['input'];
  moduleId: Scalars['ID']['input'];
};


export type MutationDeleteModuleArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteMyAccountArgs = {
  password: Scalars['String']['input'];
};


export type MutationDeleteNewsArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteOrganizationArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeleteSurveyArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteTrackingArgs = {
  id: Scalars['String']['input'];
};


export type MutationGenerateAcademyAttendanceQrArgs = {
  input: GenerateAcademyAttendanceQrInput;
};


export type MutationGetModuleUploadUrlArgs = {
  contentType: Scalars['String']['input'];
  fileName: Scalars['String']['input'];
  moduleId: Scalars['ID']['input'];
  size: Scalars['Int']['input'];
};


export type MutationInitiateAcademyCourseImmediateDebitArgs = {
  input: InitiateAcademyCourseImmediateDebitInput;
};


export type MutationInitiateDirectDebitArgs = {
  input: InitiateDirectDebitInputType;
};


export type MutationInitiateImmediateDebitArgs = {
  input: InitiateImmediateDebitInputType;
};


export type MutationLoginArgs = {
  input: LoginInputType;
};


export type MutationMarkAsReadArgs = {
  id: Scalars['String']['input'];
};


export type MutationMarkNotificationAsReadArgs = {
  id: Scalars['String']['input'];
};


export type MutationRefreshTokenArgs = {
  refreshToken: Scalars['String']['input'];
};


export type MutationRegisterAsBrokerageSocietyArgs = {
  input: RegisterAsBrokerageSocietyInputType;
};


export type MutationRegisterAsCustomerArgs = {
  input: RegisterAsCustomerInputType;
};


export type MutationRegisterAsExclusiveAgentArgs = {
  input: RegisterAsExclusiveAgentInputType;
};


export type MutationRegisterAsInsuranceBrokerArgs = {
  input: RegisterAsInsuranceBrokerInputType;
};


export type MutationRegisterAsInsuranceCompanyArgs = {
  input: RegisterRequestInsuranceCompanyInputType;
};


export type MutationRegisterAsOtherArgs = {
  input: RegisterAsOtherInputType;
};


export type MutationRegisterAsSupplierArgs = {
  input: RegisterAsSupplierInputType;
};


export type MutationRegisterDeviceArgs = {
  input: RegisterDeviceInputType;
};


export type MutationReportAcademyVideoProgressArgs = {
  courseId: Scalars['String']['input'];
  moduleIndex: Scalars['Int']['input'];
  positionSeconds: Scalars['Float']['input'];
};


export type MutationRequestAcademyCourseAssetUploadArgs = {
  input: RequestAcademyCourseAssetUploadInput;
};


export type MutationRequestAutoQuoteArgs = {
  input: AutoQuoteInputType;
};


export type MutationRequestHealthQuoteArgs = {
  input: HealthQuoteInputType;
};


export type MutationRequestOtherQuoteArgs = {
  input: OtherQuoteInputType;
};


export type MutationRequestPropertyQuoteArgs = {
  input: PropertyQuoteInputType;
};


export type MutationResendAcademyInstructorInviteArgs = {
  id: Scalars['String']['input'];
};


export type MutationSaveAutoQuoteArgs = {
  input: AutoQuoteInputType;
};


export type MutationSaveHealthQuoteArgs = {
  input: HealthQuoteInputType;
};


export type MutationSaveOtherQuoteArgs = {
  input: OtherQuoteInputType;
};


export type MutationSavePropertyQuoteArgs = {
  input: PropertyQuoteInputType;
};


export type MutationSendPasswordResetRequestArgs = {
  email: Scalars['String']['input'];
};


export type MutationSendVerificationEmailArgs = {
  email: Scalars['String']['input'];
};


export type MutationStartAcademyCourseArgs = {
  id: Scalars['String']['input'];
};


export type MutationSubmitAcademyQuizArgs = {
  input: SubmitAcademyQuizInput;
};


export type MutationSubmitFeedbackArgs = {
  input: SubmitFeedbackInput;
};


export type MutationSubmitNewsArgs = {
  input: NewsInputType;
  photo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationSubmitSurveyResponseArgs = {
  input: SubmitSurveyResponseInputType;
  surveyId: Scalars['ID']['input'];
};


export type MutationTrackAdEventsArgs = {
  events: Array<AdEventInputType>;
};


export type MutationUnregisterDeviceArgs = {
  token: Scalars['String']['input'];
};


export type MutationUpdateAcademyCourseArgs = {
  coverPhoto?: InputMaybe<Scalars['File']['input']>;
  id: Scalars['String']['input'];
  input: UpdateAcademyCourseInput;
};


export type MutationUpdateAcademyInstructorArgs = {
  id: Scalars['String']['input'];
  input: UpdateAcademyInstructorInput;
  photo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationUpdateAdvertisementArgs = {
  id: Scalars['String']['input'];
  image?: InputMaybe<Scalars['File']['input']>;
  input: AdvertisementInputType;
};


export type MutationUpdateBrokerageSocietyArgs = {
  input: BrokerageSocietyInputType;
};


export type MutationUpdateCalendarEventArgs = {
  input: UpdateCalendarEventInput;
};


export type MutationUpdateCustomerArgs = {
  input: CustomerInputType;
};


export type MutationUpdateEmailArgs = {
  input: UpdateEmailInputType;
};


export type MutationUpdateExclusiveAgentArgs = {
  input: ExclusiveAgentInputType;
};


export type MutationUpdateExclusiveAgentClientLogoArgs = {
  clientId: Scalars['String']['input'];
  logo?: InputMaybe<Scalars['File']['input']>;
  organizationId: Scalars['String']['input'];
};


export type MutationUpdateInsuranceBrokerArgs = {
  input: InsuranceBrokerInputType;
};


export type MutationUpdateInsuranceBrokerClientLogoArgs = {
  clientId: Scalars['String']['input'];
  logo?: InputMaybe<Scalars['File']['input']>;
  organizationId: Scalars['String']['input'];
};


export type MutationUpdateInsuranceCompanyArgs = {
  input: InsuranceCompanyInputType;
};


export type MutationUpdateModuleArgs = {
  id: Scalars['ID']['input'];
  input: UpdateModuleInputType;
};


export type MutationUpdateModuleOrderArgs = {
  id: Scalars['ID']['input'];
  order: Scalars['Int']['input'];
};


export type MutationUpdateMyFiscalAddressArgs = {
  input: FiscalAddressInputType;
};


export type MutationUpdateNewsArgs = {
  id: Scalars['String']['input'];
  input: NewsInputType;
  photo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationUpdateNotificationPreferencesArgs = {
  input: UpdateNotificationPreferencesInputType;
};


export type MutationUpdateOrganizationFiscalAddressArgs = {
  input: UpdateOrganizationFiscalAddressInputType;
};


export type MutationUpdateOrganizationLogoArgs = {
  id: Scalars['String']['input'];
  logo?: InputMaybe<Scalars['File']['input']>;
};


export type MutationUpdatePasswordArgs = {
  input: UpdatePasswordInputType;
};


export type MutationUpdateSubscriptionPriceArgs = {
  input: UpdateSubscriptionPriceInput;
};


export type MutationUpdateSupplierArgs = {
  input: SupplierInputType;
};


export type MutationUpdateSurveyArgs = {
  id: Scalars['ID']['input'];
  input: UpdateSurveyInputType;
};


export type MutationUpdateTrackingArgs = {
  id: Scalars['String']['input'];
  input: TrackingInputType;
};


export type MutationUploadOfficesTemplateArgs = {
  file: Scalars['String']['input'];
  organizationId: Scalars['String']['input'];
};


export type MutationUploadOrganizationTemplateArgs = {
  file: Scalars['String']['input'];
};


export type MutationValidateAcademyQrArgs = {
  input: ValidateAcademyQrInput;
};


export type MutationValidateApplePurchaseArgs = {
  input: ValidateApplePurchaseInputType;
};

export type MyAcademyCalendarItem = {
  __typename?: 'MyAcademyCalendarItem';
  courseId: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  isEnrolled: Scalars['Boolean']['output'];
  location?: Maybe<Scalars['String']['output']>;
  modality: AcademyCourseModality;
  scheduledAt: Scalars['DateTime']['output'];
  streamingUrl?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

export type MyAcademyCourse = {
  __typename?: 'MyAcademyCourse';
  courseType?: Maybe<AcademyCourseCategory>;
  durationMinutes?: Maybe<Scalars['Int']['output']>;
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  level?: Maybe<AcademyCourseLevel>;
  modality?: Maybe<AcademyCourseModality>;
  progress: Scalars['Int']['output'];
  scheduledAt?: Maybe<Scalars['DateTime']['output']>;
  title: Scalars['String']['output'];
};

export type NewsAdminFilterInputType = {
  pendingApproval?: InputMaybe<Scalars['Boolean']['input']>;
  uploadedBy?: InputMaybe<NewsUploadedBy>;
};

export enum NewsEntryType {
  Interview = 'Interview',
  News = 'News'
}

export type NewsInputType = {
  allowedOrganizationTypes?: InputMaybe<Array<OrganizationTypes>>;
  allowedRoles?: InputMaybe<Array<UserGroups>>;
  authorName?: InputMaybe<Scalars['String']['input']>;
  description: Scalars['String']['input'];
  pendingApproval?: InputMaybe<Scalars['Boolean']['input']>;
  title: Scalars['String']['input'];
  type: NewsEntryType;
  uploadedBy?: InputMaybe<NewsUploadedBy>;
  videoUrl?: InputMaybe<Scalars['String']['input']>;
  visibility?: InputMaybe<NewsVisibility>;
};

export type NewsListGroupedType = {
  __typename?: 'NewsListGroupedType';
  interviews: Array<NewsType>;
  news: Array<NewsType>;
};

export type NewsType = {
  __typename?: 'NewsType';
  allowedOrganizationTypes?: Maybe<Array<OrganizationTypes>>;
  allowedRoles?: Maybe<Array<UserGroups>>;
  authorName?: Maybe<Scalars['String']['output']>;
  date: Scalars['String']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  pendingApproval: Scalars['Boolean']['output'];
  photoUrl?: Maybe<Scalars['String']['output']>;
  time: Scalars['String']['output'];
  title: Scalars['String']['output'];
  type: NewsEntryType;
  uploadedBy: NewsUploadedBy;
  uploadedByUserId?: Maybe<Scalars['String']['output']>;
  videoUrl?: Maybe<Scalars['String']['output']>;
  visibility: NewsVisibility;
};

export enum NewsUploadedBy {
  Sektor = 'Sektor',
  ThirdParty = 'ThirdParty'
}

export enum NewsVisibility {
  Private = 'Private',
  Public = 'Public',
  RoleBased = 'RoleBased'
}

export enum NotificationKind {
  ContactViewed = 'ContactViewed',
  QuoteReceived = 'QuoteReceived',
  SurveyPublished = 'SurveyPublished'
}

export type NotificationPreferencesType = {
  __typename?: 'NotificationPreferencesType';
  enablePush: Scalars['Boolean']['output'];
  enabledTypes: Array<NotificationKind>;
};

export type NotificationType = {
  __typename?: 'NotificationType';
  createdAt: Scalars['DateTime']['output'];
  data?: Maybe<Scalars['String']['output']>;
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message: Scalars['String']['output'];
  readAt?: Maybe<Scalars['DateTime']['output']>;
  title: Scalars['String']['output'];
  type: NotificationKind;
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['String']['output'];
};

export type NotificationsPaginatedType = {
  __typename?: 'NotificationsPaginatedType';
  notifications: Array<NotificationType>;
  total: Scalars['Float']['output'];
  unreadCount: Scalars['Float']['output'];
};

export type OrganizationClientInputType = {
  id?: InputMaybe<Scalars['String']['input']>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};

export type OrganizationClientType = {
  __typename?: 'OrganizationClientType';
  id: Scalars['String']['output'];
  logoUrl?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

export enum OrganizationFeatures {
  AllowQuoting = 'AllowQuoting'
}

export type OrganizationFeaturesType = {
  __typename?: 'OrganizationFeaturesType';
  featureKey: OrganizationFeatures;
  value: Scalars['Boolean']['output'];
};

export enum OrganizationLineOfBusiness {
  Auto = 'Auto',
  Aviation = 'Aviation',
  Financial = 'Financial',
  Health = 'Health',
  Life = 'Life',
  Property = 'Property',
  Travel = 'Travel'
}

export enum OrganizationModality {
  Hybrid = 'Hybrid',
  Online = 'Online',
  Physical = 'Physical'
}

export type OrganizationOfficeInputType = {
  address: AddressInputType;
  id: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  photoUrl?: InputMaybe<Scalars['String']['input']>;
  schedule: Array<OrganizationOfficeScheduleInputType>;
};

export type OrganizationOfficeScheduleInputType = {
  fromDay: DayOfWeek;
  fromTime: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  toDay: DayOfWeek;
  toTime: Scalars['String']['input'];
};

export type OrganizationOfficeScheduleType = {
  __typename?: 'OrganizationOfficeScheduleType';
  fromDay: DayOfWeek;
  fromTime: Scalars['String']['output'];
  id: Scalars['String']['output'];
  toDay: DayOfWeek;
  toTime: Scalars['String']['output'];
};

export type OrganizationOfficeType = {
  __typename?: 'OrganizationOfficeType';
  address: AddressType;
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  photoUrl?: Maybe<Scalars['String']['output']>;
  schedule: Array<OrganizationOfficeScheduleType>;
};

export type OrganizationPaginatedType = {
  __typename?: 'OrganizationPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<OrganizationType>>;
  pages: Scalars['Int']['output'];
};

export enum OrganizationPlans {
  Premium = 'Premium',
  Standard = 'Standard'
}

export type OrganizationType = {
  __typename?: 'OrganizationType';
  clicks: Scalars['Int']['output'];
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  features: Array<OrganizationFeaturesType>;
  fiscalAddress?: Maybe<FiscalAddressType>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  logoUrlPresigned?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  plan: OrganizationPlans;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export enum OrganizationTypes {
  Admin = 'Admin',
  BrokerageSociety = 'BrokerageSociety',
  ExclusiveAgent = 'ExclusiveAgent',
  InsuranceBroker = 'InsuranceBroker',
  InsuranceCompany = 'InsuranceCompany',
  Other = 'Other',
  Supplier = 'Supplier'
}

export type OtherQuoteInputType = {
  cityId: Scalars['Int']['input'];
  comments: Scalars['String']['input'];
  customer: QuoteCustomerInputType;
  id?: InputMaybe<Scalars['String']['input']>;
  organizationId: Scalars['String']['input'];
};

export type OtherQuoteType = {
  __typename?: 'OtherQuoteType';
  city: QuoteCityType;
  comments: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  customer: QuoteCustomerType;
  id: Scalars['String']['output'];
  lineOfBusiness: QuoteLineOfBusiness;
  organization: PublicOrganizationType;
  rating?: Maybe<Scalars['Float']['output']>;
  read: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type OtpResultType = {
  __typename?: 'OtpResultType';
  message: Scalars['String']['output'];
  otpSent: Scalars['Boolean']['output'];
  payment: PaymentType;
};

export type PaginationType = {
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  sortField?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<Scalars['String']['input']>;
};

/** Available payment methods */
export enum PaymentMethod {
  AppleInAppPurchase = 'AppleInAppPurchase',
  DirectDebit = 'DirectDebit',
  ImmediateDebit = 'ImmediateDebit',
  MobilePayment = 'MobilePayment'
}

/** Business purpose of a payment transaction */
export enum PaymentPurpose {
  AcademyCourse = 'AcademyCourse',
  Subscription = 'Subscription',
  UnassignedMobile = 'UnassignedMobile'
}

/** Payment transaction status */
export enum PaymentStatus {
  Completed = 'Completed',
  Expired = 'Expired',
  Failed = 'Failed',
  Pending = 'Pending',
  Processing = 'Processing',
  Refunded = 'Refunded'
}

export type PaymentType = {
  __typename?: 'PaymentType';
  amountUsd: Scalars['Float']['output'];
  amountVes: Scalars['Float']['output'];
  concept?: Maybe<Scalars['String']['output']>;
  courseId?: Maybe<Scalars['String']['output']>;
  courseTitle?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  currency: Currency;
  errorMessage?: Maybe<Scalars['String']['output']>;
  exchangeRate: Scalars['Float']['output'];
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  externalReference?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  internalReference?: Maybe<Scalars['String']['output']>;
  method: PaymentMethod;
  paidAt?: Maybe<Scalars['DateTime']['output']>;
  purpose: PaymentPurpose;
  status: PaymentStatus;
  subscriptionPeriod: SubscriptionPeriod;
  subscriptionPlan: SubscriptionPlan;
};

export type PropertyQuoteInputType = {
  cityId: Scalars['Int']['input'];
  comments?: InputMaybe<Scalars['String']['input']>;
  customer: QuoteCustomerInputType;
  id?: InputMaybe<Scalars['String']['input']>;
  industryAndCommerce: Scalars['Boolean']['input'];
  organizationId: Scalars['String']['input'];
  residentialComplex: Scalars['Boolean']['input'];
};

export type PropertyQuoteType = {
  __typename?: 'PropertyQuoteType';
  city: QuoteCityType;
  comments?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  customer: QuoteCustomerType;
  id: Scalars['String']['output'];
  industryAndCommerce: Scalars['Boolean']['output'];
  lineOfBusiness: QuoteLineOfBusiness;
  organization: PublicOrganizationType;
  rating?: Maybe<Scalars['Float']['output']>;
  read: Scalars['Boolean']['output'];
  residentialComplex: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

/** Published Academy course safe for anonymous, SEO-indexable pages. */
export type PublicAcademyCourse = {
  __typename?: 'PublicAcademyCourse';
  /** Reference price in VES at the current rate; the amount to pay is fixed by academyCoursePaymentQuote */
  amountVes?: Maybe<Scalars['Float']['output']>;
  courseType?: Maybe<AcademyCourseCategory>;
  description: Scalars['String']['output'];
  durationMinutes?: Maybe<Scalars['Int']['output']>;
  enrolledCount: Scalars['Int']['output'];
  /** Current USD->VES rate used for amountVes; null for free courses or when the rate is unavailable */
  exchangeRate?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  instructor?: Maybe<PublicAcademyInstructor>;
  instructorId?: Maybe<Scalars['String']['output']>;
  instructorName?: Maybe<Scalars['String']['output']>;
  level?: Maybe<AcademyCourseLevel>;
  /** Only for Presential courses */
  location?: Maybe<Scalars['String']['output']>;
  maxCapacity?: Maybe<Scalars['Int']['output']>;
  modality?: Maybe<AcademyCourseModality>;
  priceUsd: Scalars['Float']['output'];
  scheduledAt?: Maybe<Scalars['DateTime']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  syllabus: Array<PublicAcademyCourseSyllabusItem>;
  title: Scalars['String']['output'];
};

/** Public outline of a course module. Never exposes lesson content, video URLs, attachments or quiz questions. */
export type PublicAcademyCourseSyllabusItem = {
  __typename?: 'PublicAcademyCourseSyllabusItem';
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type: AcademyCourseModuleType;
};

/** Academy teacher/expert profile safe for anonymous, SEO-indexable pages (no email). */
export type PublicAcademyInstructor = {
  __typename?: 'PublicAcademyInstructor';
  bio?: Maybe<Scalars['String']['output']>;
  /** Published courses of the instructor */
  courseCount: Scalars['Int']['output'];
  /** Published courses of the instructor */
  courses: Array<PublicAcademyCourse>;
  headline?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  photoUrl?: Maybe<Scalars['String']['output']>;
};

export type PublicOrganizationFilterAddressType = {
  city?: InputMaybe<Scalars['Int']['input']>;
  state?: InputMaybe<Scalars['Int']['input']>;
};

export type PublicOrganizationFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type PublicOrganizationPaginatedType = {
  __typename?: 'PublicOrganizationPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<PublicOrganizationType>>;
  pages: Scalars['Int']['output'];
};

export type PublicOrganizationType = BasePublicOrganizationType & {
  __typename?: 'PublicOrganizationType';
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  name: Scalars['String']['output'];
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  socialMediaLinks: Array<SocialMediaLinkType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  academyCalendarItems: Array<AcademyCalendarItem>;
  academyCourse?: Maybe<AcademyCourse>;
  academyCoursePaymentQuote: AcademyCoursePaymentQuote;
  academyCoursePaymentStatus: AcademyCoursePaymentStatus;
  /** Students enrolled in a course (Active/Approved/Completed) */
  academyCourseStudents: Array<AcademyCourseStudent>;
  academyCourses: Array<AcademyCourseListItem>;
  academyDashboard: AcademyDashboard;
  academyInstructor?: Maybe<AcademyInstructor>;
  /** Academy teachers/experts, sorted by name */
  academyInstructors: Array<AcademyInstructor>;
  academyStudent: AcademyStudentDetail;
  academyStudents: Array<AcademyStudentSummary>;
  activeAdvertisements: Array<AdvertisementType>;
  /** Admin: downloads and usage for iOS (App Store), Android (Google Play), web (Google Analytics) and Sektor itself, for a date range. Store and Analytics data is cached for 6 h; refresh=true reloads. */
  adminMetrics: AdminMetrics;
  /** Admin: an organization's plan, expiry date and payments (method, references, payer data, fiscal invoice). */
  adminSubscriptionDetail: AdminSubscriptionDetail;
  adminUserById?: Maybe<AdminType>;
  adminUsers: Array<AdminType>;
  advertisementStats: Array<AdvertisementStatsType>;
  advertisements: Array<AdvertisementType>;
  allModules: Array<ModuleType>;
  /** Admin: Get all payments */
  allPayments: Array<PaymentType>;
  autoQuoteById: AutoQuoteType;
  /** Get list of available banks */
  banks: Array<BankType>;
  calendarEventsByYear: Array<CalendarEventType>;
  clinics: SupplierPaginatedType;
  customerById: CustomerType;
  /** Get current USD to VES exchange rate */
  exchangeRate: ExchangeRateType;
  getCountryByCode?: Maybe<CountryType>;
  healthQuoteById: HealthQuoteType;
  homeNews: Array<NewsType>;
  insuranceCompaniesByClinic: Array<Scalars['String']['output']>;
  moduleById?: Maybe<ModuleType>;
  modules: Array<ModuleType>;
  myAcademyAttendanceQr: AcademyAttendanceQr;
  myAcademyCalendarItems: Array<MyAcademyCalendarItem>;
  myAcademyCourses: Array<MyAcademyCourse>;
  /** AcademyAdmin: the caller's own instructor profile (created on first access) */
  myAcademyInstructor: AcademyInstructor;
  /** Get payment history for current user/organization */
  myPayments: Array<PaymentType>;
  /** Get subscription details for the current organization */
  mySubscription?: Maybe<SubscriptionDetailsType>;
  mySurveys: Array<SurveyType>;
  news: Array<NewsType>;
  newsAndInterviewsList: NewsListGroupedType;
  newsById?: Maybe<NewsType>;
  newsUserById?: Maybe<UserType>;
  newsUsers: Array<UserType>;
  notificationPreferences: NotificationPreferencesType;
  notifications: NotificationsPaginatedType;
  officesTemplate: FileTemplateType;
  organizationById: OrganizationType;
  organizationTemplate: FileTemplateType;
  organizationTemplateDownload: FileTemplateType;
  otherQuoteById: OtherQuoteType;
  /** Get payment by ID */
  payment?: Maybe<PaymentType>;
  profile: UserType;
  propertyQuoteById: PropertyQuoteType;
  /** Public: a Published Academy course by id or slug (no authentication) */
  publicAcademyCourse?: Maybe<PublicAcademyCourse>;
  /** Public: Published Academy courses (no authentication) */
  publicAcademyCourses: Array<PublicAcademyCourse>;
  /** Public: one Academy teacher/expert by id (no authentication) */
  publicAcademyInstructor?: Maybe<PublicAcademyInstructor>;
  /** Public: Academy teachers/experts (no authentication) */
  publicAcademyInstructors: Array<PublicAcademyInstructor>;
  publicBrokerageSocieties: BrokerageSocietyPaginatedType;
  publicBrokerageSocietyById: BrokerageSocietyType;
  publicExclusiveAgentById: ExclusiveAgentType;
  publicExclusiveAgents: ExclusiveAgentPaginatedType;
  publicInsuranceBrokerById: InsuranceBrokerType;
  publicInsuranceBrokers: InsuranceBrokerPaginatedType;
  publicInsuranceCompanies: InsuranceCompanyPaginatedType;
  publicInsuranceCompanyById: InsuranceCompanyType;
  publicOrganizations: PublicOrganizationPaginatedType;
  publicSupplierById: SupplierType;
  publicSuppliers: SupplierPaginatedType;
  quoteById?: Maybe<QuoteType>;
  quotes: QuotePaginatedType;
  searchOrganizations: OrganizationPaginatedType;
  /** Get subscription price for a specific plan */
  subscriptionPrice?: Maybe<SubscriptionPriceType>;
  /** Get subscription prices */
  subscriptionPrices: Array<SubscriptionPriceType>;
  surveyById?: Maybe<SurveyType>;
  surveyDetail: SurveyDetailType;
  surveyResponses: SurveyResponsesPaginatedType;
  surveyResultsForUser: Array<SurveyQuestionResultType>;
  surveyTargetCandidates: Array<SurveyTargetCandidateType>;
  surveys: Array<SurveyType>;
  totalQuotesCount: Scalars['Int']['output'];
  trackingByEntityId: Array<TrackingType>;
  trackingByEventType: Array<TrackingType>;
  trackingById?: Maybe<TrackingType>;
  unreadNotificationCount: Scalars['Int']['output'];
  /** Public: verifies an Academy certificate by its code (e.g. CERT-1A2B3C4D). Null when not found. */
  verifyAcademyCertificate?: Maybe<AcademyCertificateVerification>;
};


export type QueryAcademyCourseArgs = {
  id: Scalars['String']['input'];
};


export type QueryAcademyCourseStudentsArgs = {
  courseId: Scalars['String']['input'];
};


export type QueryAcademyCoursePaymentQuoteArgs = {
  courseId: Scalars['String']['input'];
};


export type QueryAcademyCoursePaymentStatusArgs = {
  courseId: Scalars['String']['input'];
};


export type QueryAcademyCoursesArgs = {
  courseType?: InputMaybe<AcademyCourseCategory>;
  modality?: InputMaybe<AcademyCourseModality>;
  status?: InputMaybe<AcademyCourseStatus>;
};


export type QueryAcademyInstructorArgs = {
  id: Scalars['String']['input'];
};


export type QueryAcademyStudentArgs = {
  id: Scalars['String']['input'];
};


export type QueryAdminMetricsArgs = {
  from?: InputMaybe<Scalars['String']['input']>;
  refresh?: InputMaybe<Scalars['Boolean']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAdminSubscriptionDetailArgs = {
  organizationId: Scalars['String']['input'];
};


export type QueryAdminUserByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryAdvertisementStatsArgs = {
  from?: InputMaybe<Scalars['DateTime']['input']>;
  to?: InputMaybe<Scalars['DateTime']['input']>;
};


export type QueryAllModulesArgs = {
  filter?: InputMaybe<ModuleFilterInputType>;
};


export type QueryAllPaymentsArgs = {
  organizationId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAutoQuoteByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryCalendarEventsByYearArgs = {
  year: Scalars['Int']['input'];
};


export type QueryClinicsArgs = {
  filter?: InputMaybe<SupplierFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryCustomerByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetCountryByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryHealthQuoteByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryInsuranceCompaniesByClinicArgs = {
  clinicId: Scalars['String']['input'];
};


export type QueryModuleByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryModulesArgs = {
  filter?: InputMaybe<ModuleFilterInputType>;
};


export type QueryMyAcademyAttendanceQrArgs = {
  courseId: Scalars['String']['input'];
};


export type QueryNewsArgs = {
  filter?: InputMaybe<NewsAdminFilterInputType>;
};


export type QueryNewsByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryNewsUserByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryNotificationsArgs = {
  pagination?: InputMaybe<PaginationType>;
};


export type QueryOrganizationByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryOtherQuoteByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPaymentArgs = {
  id: Scalars['String']['input'];
};


export type QueryPropertyQuoteByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicAcademyCourseArgs = {
  idOrSlug: Scalars['String']['input'];
};


export type QueryPublicAcademyCoursesArgs = {
  courseType?: InputMaybe<AcademyCourseCategory>;
  modality?: InputMaybe<AcademyCourseModality>;
};


export type QueryPublicAcademyInstructorArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicBrokerageSocietiesArgs = {
  filter?: InputMaybe<BrokerageSocietyFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryPublicBrokerageSocietyByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicExclusiveAgentByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicExclusiveAgentsArgs = {
  filter?: InputMaybe<ExclusiveAgentFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryPublicInsuranceBrokerByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicInsuranceBrokersArgs = {
  filter?: InputMaybe<InsuranceBrokerFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryPublicInsuranceCompaniesArgs = {
  filter?: InputMaybe<InsuranceCompanyFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryPublicInsuranceCompanyByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicOrganizationsArgs = {
  filter?: InputMaybe<PublicOrganizationFilterType>;
  pagination: PaginationType;
};


export type QueryPublicSupplierByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryPublicSuppliersArgs = {
  filter?: InputMaybe<SupplierFilterType>;
  pagination?: InputMaybe<PaginationType>;
};


export type QueryQuoteByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryQuotesArgs = {
  filter?: InputMaybe<QuoteFilterType>;
  organizationId?: InputMaybe<Scalars['String']['input']>;
  pagination?: InputMaybe<PaginationType>;
};


export type QuerySearchOrganizationsArgs = {
  filter?: InputMaybe<SearchOrganizationFilterType>;
  pagination: PaginationType;
};


export type QuerySubscriptionPriceArgs = {
  plan: SubscriptionPlan;
};


export type QuerySurveyByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySurveyDetailArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySurveyResponsesArgs = {
  pagination?: InputMaybe<PaginationType>;
  surveyId: Scalars['ID']['input'];
};


export type QuerySurveyResultsForUserArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySurveyTargetCandidatesArgs = {
  targetTypes: Array<SurveyTarget>;
};


export type QueryTrackingByEntityIdArgs = {
  entityId: Scalars['String']['input'];
};


export type QueryTrackingByEventTypeArgs = {
  eventType: EventType;
};


export type QueryTrackingByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryVerifyAcademyCertificateArgs = {
  code: Scalars['String']['input'];
};

export type QuoteCityType = {
  __typename?: 'QuoteCityType';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type QuoteCustomerInputType = {
  email: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export type QuoteCustomerType = {
  __typename?: 'QuoteCustomerType';
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
};

export type QuoteFilterType = {
  customerName?: InputMaybe<Scalars['String']['input']>;
  dateFrom?: InputMaybe<Scalars['DateTime']['input']>;
  dateTo?: InputMaybe<Scalars['DateTime']['input']>;
  lineOfBusinesses?: InputMaybe<Array<Scalars['String']['input']>>;
  read?: InputMaybe<Scalars['Boolean']['input']>;
};

/** The line of business for the quote */
export enum QuoteLineOfBusiness {
  Auto = 'Auto',
  Health = 'Health',
  Other = 'Other',
  Property = 'Property'
}

export type QuotePaginatedType = {
  __typename?: 'QuotePaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<QuoteType>>;
  pages: Scalars['Int']['output'];
};

export type QuoteType = {
  __typename?: 'QuoteType';
  city: QuoteCityType;
  comments?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  customer: QuoteCustomerType;
  id: Scalars['String']['output'];
  lineOfBusiness: QuoteLineOfBusiness;
  organization: PublicOrganizationType;
  rating?: Maybe<Scalars['Float']['output']>;
  read: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RatingDistributionType = {
  __typename?: 'RatingDistributionType';
  count: Scalars['Int']['output'];
  rating: Scalars['Int']['output'];
};

export type RecognitionInputType = {
  date: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  giver: Scalars['String']['input'];
  id?: InputMaybe<Scalars['ID']['input']>;
  title: Scalars['String']['input'];
};

export type RecognitionType = {
  __typename?: 'RecognitionType';
  date: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  giver: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type RegisterAsBrokerageSocietyInputType = {
  contact: BrokerageSocietyContactInputType;
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  license: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  rif: Scalars['String']['input'];
};

export type RegisterAsCustomerInputType = {
  birthdate: Scalars['String']['input'];
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  sex: Sexes;
};

export type RegisterAsCustomerResponseType = {
  __typename?: 'RegisterAsCustomerResponseType';
  customerId: Scalars['String']['output'];
  userId: Scalars['String']['output'];
};

export type RegisterAsExclusiveAgentInputType = {
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  license: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  sex: Sexes;
};

export type RegisterAsInsuranceBrokerInputType = {
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  license: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  sex: Sexes;
};

export type RegisterAsOrganizationResponseType = {
  __typename?: 'RegisterAsOrganizationResponseType';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  type: OrganizationTypes;
  userId: Scalars['String']['output'];
};

export type RegisterAsOtherInputType = {
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  sex: Sexes;
};

export type RegisterAsSupplierInputType = {
  email: Scalars['String']['input'];
  fiscalAddress?: InputMaybe<FiscalAddressInputType>;
  name: Scalars['String']['input'];
  offices?: InputMaybe<Array<OrganizationOfficeInputType>>;
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  serviceType: ServiceSupplierTypes;
};

export type RegisterDeviceInputType = {
  platform: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type RegisterRequestInsuranceCompanyInputType = {
  companyName: Scalars['String']['input'];
  contactName: Scalars['String']['input'];
  email: Scalars['String']['input'];
  instagramUrl?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  subtype?: InputMaybe<InsuranceCompanySubtype>;
};

export type RequestAcademyCourseAssetUploadInput = {
  assetType: AcademyCourseAssetType;
  contentType: Scalars['String']['input'];
  fileName: Scalars['String']['input'];
  size: Scalars['Float']['input'];
};

export type SearchOrganizationFilterType = {
  createdAfter?: InputMaybe<Scalars['String']['input']>;
  createdBefore?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  nameTarget?: InputMaybe<SearchOrganizationNameTarget>;
  type?: InputMaybe<OrganizationTypes>;
};

/** Where to search the name filter: All (both), Organization only, or Customer only */
export enum SearchOrganizationNameTarget {
  All = 'All',
  Customer = 'Customer',
  Organization = 'Organization'
}

export enum ServiceSupplierTypes {
  Clinic = 'Clinic',
  MedicalHouse = 'MedicalHouse',
  PrimaryCare = 'PrimaryCare',
  Workshop = 'Workshop'
}

export enum Sexes {
  Female = 'Female',
  Male = 'Male',
  PreferNotSay = 'PreferNotSay'
}

export type SocialMediaLinkInputType = {
  platform: SocialMediaPlatform;
  url: Scalars['String']['input'];
};

export type SocialMediaLinkType = {
  __typename?: 'SocialMediaLinkType';
  platform: SocialMediaPlatform;
  url: Scalars['String']['output'];
};

/** Social media platform */
export enum SocialMediaPlatform {
  EmergencyPhone = 'EmergencyPhone',
  Facebook = 'Facebook',
  Instagram = 'Instagram',
  Phone = 'Phone',
  Twitter = 'Twitter',
  Website = 'Website',
  Whatsapp = 'Whatsapp'
}

export type StateType = {
  __typename?: 'StateType';
  cities: Array<CityType>;
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};

export type StudyInputType = {
  description?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  institution: Scalars['String']['input'];
  startDate: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type StudyType = {
  __typename?: 'StudyType';
  description?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  institution: Scalars['String']['output'];
  startDate: Scalars['DateTime']['output'];
  title: Scalars['String']['output'];
};

export type SubmitAcademyQuizInput = {
  answers: Array<AcademyQuizAnswerInput>;
  courseId: Scalars['String']['input'];
  /** Index of the Quiz module. Omit (or null) to submit the course final quiz. */
  moduleIndex?: InputMaybe<Scalars['Int']['input']>;
};

export type SubmitFeedbackInput = {
  content: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type SubmitSurveyResponseInputType = {
  answers: Array<SurveyAnswerInputType>;
};

export type SubscriptionDetailsType = {
  __typename?: 'SubscriptionDetailsType';
  autoRenew: Scalars['Boolean']['output'];
  bcvCalculator: Scalars['Boolean']['output'];
  calendar: Scalars['Boolean']['output'];
  endDate?: Maybe<Scalars['DateTime']['output']>;
  features: Array<Scalars['String']['output']>;
  gracePeriodEndDate?: Maybe<Scalars['DateTime']['output']>;
  isGracePeriod: Scalars['Boolean']['output'];
  isPaid: Scalars['Boolean']['output'];
  news: Scalars['Boolean']['output'];
  nextBillingDate?: Maybe<Scalars['DateTime']['output']>;
  notifications: Scalars['Boolean']['output'];
  period?: Maybe<SubscriptionPeriod>;
  plan: SubscriptionPlan;
  preferredPaymentMethod?: Maybe<PaymentMethod>;
  quotes: Scalars['Boolean']['output'];
  startDate?: Maybe<Scalars['DateTime']['output']>;
};

/** Subscription billing period */
export enum SubscriptionPeriod {
  Annual = 'Annual',
  Monthly = 'Monthly'
}

export enum SubscriptionPlan {
  Bronze = 'Bronze',
  Diamond = 'Diamond',
  Free = 'Free',
  Gold = 'Gold',
  None = 'None'
}

export type SubscriptionPriceType = {
  __typename?: 'SubscriptionPriceType';
  annualPriceUsd: Scalars['Float']['output'];
  annualPriceVes?: Maybe<Scalars['Float']['output']>;
  bcvCalculator: Scalars['Boolean']['output'];
  calendar: Scalars['Boolean']['output'];
  features: Array<Scalars['String']['output']>;
  monthlyPriceUsd: Scalars['Float']['output'];
  monthlyPriceVes?: Maybe<Scalars['Float']['output']>;
  news: Scalars['Boolean']['output'];
  notifications: Scalars['Boolean']['output'];
  plan: SubscriptionPlan;
  quotes: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
};

export type SupplierFilterType = {
  address?: InputMaybe<PublicOrganizationFilterAddressType>;
  clinicOrder?: InputMaybe<ClinicOrder>;
  insuranceCompanyId?: InputMaybe<Scalars['String']['input']>;
  lineOfBusiness?: InputMaybe<OrganizationLineOfBusiness>;
  modality?: InputMaybe<OrganizationModality>;
  name?: InputMaybe<Scalars['String']['input']>;
  office?: InputMaybe<Scalars['String']['input']>;
  serviceType?: InputMaybe<Scalars['String']['input']>;
  stateId?: InputMaybe<Scalars['Float']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type SupplierInputType = {
  allies: Array<Scalars['String']['input']>;
  coverageStates: Array<Scalars['Float']['input']>;
  foundationYear: Scalars['Float']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  identification?: InputMaybe<Scalars['String']['input']>;
  insuranceCompanies: Array<Scalars['String']['input']>;
  insuranceCompanyRelations?: InputMaybe<Array<InputMaybe<SupplierInsuranceCompanyRelationInputType>>>;
  license?: InputMaybe<Scalars['String']['input']>;
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: InputMaybe<Scalars['String']['input']>;
  modality: OrganizationModality;
  motto?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  offices: Array<OrganizationOfficeInputType>;
  serviceType: ServiceSupplierTypes;
  services: Array<SupplierServiceInputType>;
  socialMediaLinks: Array<SocialMediaLinkInputType>;
  type: OrganizationTypes;
};

export type SupplierInsuranceCompanyRelationInputType = {
  depositRequired?: InputMaybe<Scalars['Boolean']['input']>;
  fullyContractedClinic?: InputMaybe<Scalars['Boolean']['input']>;
  insuranceCompanyId: Scalars['String']['input'];
  reasonableExpensesApplicable?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SupplierInsuranceCompanyRelationType = {
  __typename?: 'SupplierInsuranceCompanyRelationType';
  depositRequired?: Maybe<Scalars['Boolean']['output']>;
  fullyContractedClinic?: Maybe<Scalars['Boolean']['output']>;
  insuranceCompanyId: Scalars['String']['output'];
  reasonableExpensesApplicable?: Maybe<Scalars['Boolean']['output']>;
};

export type SupplierPaginatedType = {
  __typename?: 'SupplierPaginatedType';
  count: Scalars['Int']['output'];
  items?: Maybe<Array<SupplierType>>;
  pages: Scalars['Int']['output'];
};

export type SupplierServiceInputType = {
  description: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};

export type SupplierServiceType = {
  __typename?: 'SupplierServiceType';
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type SupplierType = BasePublicOrganizationType & {
  __typename?: 'SupplierType';
  allies: Array<PublicOrganizationType>;
  coverageStates: Array<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  foundationYear?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  identification?: Maybe<Scalars['String']['output']>;
  insuranceCompanies: Array<InsuranceCompanyType>;
  insuranceCompanyRelations: Array<SupplierInsuranceCompanyRelationType>;
  isActive: Scalars['Boolean']['output'];
  license?: Maybe<Scalars['String']['output']>;
  lineOfBusiness: Array<OrganizationLineOfBusiness>;
  logoUrl?: Maybe<Scalars['String']['output']>;
  modality: OrganizationModality;
  motto?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  offices: Array<OrganizationOfficeType>;
  plan: OrganizationPlans;
  rating: Scalars['Float']['output'];
  serviceType: ServiceSupplierTypes;
  services: Array<SupplierServiceType>;
  socialMediaLinks: Array<SocialMediaLinkType>;
  /** Subscription plan in force today (an expired paid plan counts as Free). Bronze profiles show contact data but do not take quote requests. */
  subscriptionPlan: SubscriptionPlan;
  type: OrganizationTypes;
  updatedAt: Scalars['DateTime']['output'];
};

export type SurveyAnswerInputType = {
  questionId: Scalars['String']['input'];
  /** JSON encoded value (string | string[] | number | boolean) */
  value: Scalars['String']['input'];
};

export type SurveyAnswerType = {
  __typename?: 'SurveyAnswerType';
  questionId: Scalars['String']['output'];
  /** JSON encoded value (string | string[] | number | boolean) */
  value: Scalars['String']['output'];
};

export type SurveyDetailType = {
  __typename?: 'SurveyDetailType';
  results: Array<SurveyQuestionResultType>;
  survey: SurveyType;
};

/** How to notify users about new surveys */
export enum SurveyNotificationType {
  Both = 'Both',
  Email = 'Email',
  None = 'None',
  Push = 'Push'
}

export type SurveyQuestionInputType = {
  id?: InputMaybe<Scalars['String']['input']>;
  options?: InputMaybe<Array<Scalars['String']['input']>>;
  required?: InputMaybe<Scalars['Boolean']['input']>;
  title: Scalars['String']['input'];
  type: SurveyQuestionType;
  visible?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SurveyQuestionOptionCountType = {
  __typename?: 'SurveyQuestionOptionCountType';
  count: Scalars['Int']['output'];
  option: Scalars['String']['output'];
};

export type SurveyQuestionResultType = {
  __typename?: 'SurveyQuestionResultType';
  averageRating?: Maybe<Scalars['Float']['output']>;
  freeTextSamples?: Maybe<Array<Scalars['String']['output']>>;
  noCount?: Maybe<Scalars['Int']['output']>;
  optionCounts?: Maybe<Array<SurveyQuestionOptionCountType>>;
  questionId: Scalars['String']['output'];
  questionTitle: Scalars['String']['output'];
  questionType: SurveyQuestionType;
  ratingDistribution?: Maybe<Array<RatingDistributionType>>;
  totalAnswers: Scalars['Int']['output'];
  yesCount?: Maybe<Scalars['Int']['output']>;
};

/** Type of survey question */
export enum SurveyQuestionType {
  FreeText = 'FreeText',
  MultipleChoice = 'MultipleChoice',
  Rating = 'Rating',
  SingleChoice = 'SingleChoice',
  YesNo = 'YesNo'
}

export type SurveyQuestionType_Gql = {
  __typename?: 'SurveyQuestionType_GQL';
  id: Scalars['String']['output'];
  options?: Maybe<Array<Scalars['String']['output']>>;
  required: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  type: SurveyQuestionType;
  visible: Scalars['Boolean']['output'];
};

export type SurveyResponseType = {
  __typename?: 'SurveyResponseType';
  answers: Array<SurveyAnswerType>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  surveyId: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['ID']['output'];
};

export type SurveyResponsesPaginatedType = {
  __typename?: 'SurveyResponsesPaginatedType';
  responses: Array<SurveyResponseType>;
  total: Scalars['Int']['output'];
};

/** Target audience for surveys */
export enum SurveyTarget {
  Admin = 'Admin',
  BrokerageSociety = 'BrokerageSociety',
  Customer = 'Customer',
  ExclusiveAgent = 'ExclusiveAgent',
  InsuranceBroker = 'InsuranceBroker',
  InsuranceCompany = 'InsuranceCompany',
  Member = 'Member',
  News = 'News',
  Supplier = 'Supplier'
}

export type SurveyTargetCandidateType = {
  __typename?: 'SurveyTargetCandidateType';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type SurveyTargetConfigInputType = {
  mode: Scalars['String']['input'];
  targetTypes?: InputMaybe<Array<SurveyTarget>>;
  userIds?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type SurveyTargetConfigType = {
  __typename?: 'SurveyTargetConfigType';
  mode: Scalars['String']['output'];
  targetTypes?: Maybe<Array<SurveyTarget>>;
  userIds?: Maybe<Array<Scalars['ID']['output']>>;
};

export type SurveyType = {
  __typename?: 'SurveyType';
  createdAt: Scalars['DateTime']['output'];
  createdBy: Scalars['ID']['output'];
  description: Scalars['String']['output'];
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  notificationType: SurveyNotificationType;
  questions: Array<SurveyQuestionType_Gql>;
  responsesCount: Scalars['Int']['output'];
  target: SurveyTargetConfigType;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type TrackingInputType = {
  entityId: Scalars['String']['input'];
  entityType: EntityType;
  eventType: EventType;
  user?: InputMaybe<TrackingUserInputType>;
};

export type TrackingType = {
  __typename?: 'TrackingType';
  _id: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  entityId: Scalars['String']['output'];
  entityType: EntityType;
  eventType: EventType;
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<TrackingUserType>;
};

export type TrackingUserInputType = {
  _id?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  group: UserGroups;
  name?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type TrackingUserType = {
  __typename?: 'TrackingUserType';
  _id?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  group: UserGroups;
  name?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
};

export type UpdateAcademyCourseInput = {
  courseType?: InputMaybe<AcademyCourseCategory>;
  description?: InputMaybe<Scalars['String']['input']>;
  durationMinutes?: InputMaybe<Scalars['Int']['input']>;
  finalQuizQuestions?: InputMaybe<Array<AcademyQuizQuestionInput>>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  /** Admin: changes the instructor. Ignored for AcademyAdmin (always its own profile). */
  instructorId?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<AcademyCourseLevel>;
  location?: InputMaybe<Scalars['String']['input']>;
  maxCapacity?: InputMaybe<Scalars['Int']['input']>;
  modality?: InputMaybe<AcademyCourseModality>;
  modules?: InputMaybe<Array<AcademyCourseModuleInput>>;
  passingScore?: InputMaybe<Scalars['Int']['input']>;
  priceUsd?: InputMaybe<Scalars['Float']['input']>;
  scheduledAt?: InputMaybe<Scalars['DateTime']['input']>;
  streamingUrl?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAcademyInstructorInput = {
  /** Empty string clears it */
  bio?: InputMaybe<Scalars['String']['input']>;
  /** Empty string clears it */
  headline?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  /** Empty string removes the photo */
  photoUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCalendarEventInput = {
  date?: InputMaybe<Scalars['DateTime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateEmailInputType = {
  newEmail: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type UpdateEmailResponseType = {
  __typename?: 'UpdateEmailResponseType';
  message: Scalars['String']['output'];
  newEmail: Scalars['String']['output'];
  requiresVerification: Scalars['Boolean']['output'];
  success: Scalars['Boolean']['output'];
  verificationSent?: Maybe<Scalars['Boolean']['output']>;
};

export type UpdateModuleInputType = {
  applicablePlans?: InputMaybe<Array<SubscriptionPlan>>;
  description?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  latest?: InputMaybe<Scalars['Boolean']['input']>;
  order?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateNotificationPreferencesInputType = {
  enablePush?: InputMaybe<Scalars['Boolean']['input']>;
  enabledTypes?: InputMaybe<Array<NotificationKind>>;
};

export type UpdateOrganizationFiscalAddressInputType = {
  fiscalAddress: FiscalAddressInputType;
  id: Scalars['String']['input'];
};

export type UpdatePasswordInputType = {
  newPassword: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type UpdateSubscriptionPriceInput = {
  annualPriceUsd?: InputMaybe<Scalars['Float']['input']>;
  bcvCalculator?: InputMaybe<Scalars['Boolean']['input']>;
  calendar?: InputMaybe<Scalars['Boolean']['input']>;
  features?: InputMaybe<Array<Scalars['String']['input']>>;
  monthlyPriceUsd?: InputMaybe<Scalars['Float']['input']>;
  news?: InputMaybe<Scalars['Boolean']['input']>;
  notifications?: InputMaybe<Scalars['Boolean']['input']>;
  plan: SubscriptionPlan;
  quotes?: InputMaybe<Scalars['Boolean']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSurveyInputType = {
  description?: InputMaybe<Scalars['String']['input']>;
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  notificationType?: InputMaybe<SurveyNotificationType>;
  questions?: InputMaybe<Array<SurveyQuestionInputType>>;
  target?: InputMaybe<SurveyTargetConfigInputType>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UploadFileSignedUrlResponse = {
  __typename?: 'UploadFileSignedUrlResponse';
  module: ModuleType;
  signedUrl: Scalars['String']['output'];
};

export type UploadFileTemplateResult = {
  __typename?: 'UploadFileTemplateResult';
  /** Message associated with the upload result */
  message: Scalars['String']['output'];
  /** Status of the upload */
  status: Scalars['String']['output'];
  /** Type of the organization */
  type: Scalars['String']['output'];
};

export enum UserGroups {
  AcademyAdmin = 'AcademyAdmin',
  Admin = 'Admin',
  Customer = 'Customer',
  Member = 'Member',
  News = 'News'
}

export type UserType = {
  __typename?: 'UserType';
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  fiscalAddress?: Maybe<FiscalAddressType>;
  group?: Maybe<UserGroups>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  subscription?: Maybe<SubscriptionDetailsType>;
  subscriptionPlan?: Maybe<SubscriptionPlan>;
  verifiedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ValidateAcademyQrInput = {
  courseId: Scalars['String']['input'];
  qrPayload: Scalars['String']['input'];
};

export type ValidateAcademyQrResult = {
  __typename?: 'ValidateAcademyQrResult';
  message: Scalars['String']['output'];
  studentId?: Maybe<Scalars['String']['output']>;
  studentName?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type ValidateApplePurchaseInputType = {
  /** Apple product identifier (e.g., com.sektorApp.gold.monthly) */
  productId: Scalars['String']['input'];
  /** JWS transaction token from StoreKit 2 */
  transactionToken: Scalars['String']['input'];
};
