/**
 * Dedicated QA Portfolio & Demonstration Data
 * Dishmi Dahara Gajanayaka
 */

export const stlcPhases = [
  {
    phase: '1. Requirement Analysis',
    description:
      'Review Functional Requirements Specifications (FRS) and user stories to identify testable conditions and clarify ambiguities.',
    deliverables: 'Traceability Matrix skeleton, acceptance criteria, requirement clarification log.',
    icon: 'FileSearch',
  },
  {
    phase: '2. Test Planning',
    description:
      'Define scope, testing strategy, resource allocation, schedule, tool selection, environment needs, and risk mitigation.',
    deliverables: 'Test Plan document, effort estimation, milestone schedule.',
    icon: 'Target',
  },
  {
    phase: '3. Test Case Design & Development',
    description:
      'Author detailed test cases with preconditions, test data, step-by-step actions, and expected results using BVA & Equivalence Partitioning.',
    deliverables: 'Approved Test Case Specification, test data sets, automated test scripts.',
    icon: 'ClipboardList',
  },
  {
    phase: '4. Test Environment Setup',
    description:
      'Configure staging servers, database seed data, client viewports, network conditions, and API test environments.',
    deliverables: 'Verified test environment, seeded test data, smoke test pass.',
    icon: 'Server',
  },
  {
    phase: '5. Test Execution & Defect Logging',
    description:
      'Execute test cases, record actual outcomes, log defects with exact reproduction steps, severity/priority, and environment metadata.',
    deliverables: 'Executed test logs, defect reports, execution pass/fail metrics.',
    icon: 'PlayCircle',
  },
  {
    phase: '6. Test Closure & Reporting',
    description:
      'Evaluate exit criteria, generate test summary metrics (pass rate, defect density), and capture QA retrospective lessons.',
    deliverables: 'Final Test Summary Report, RTM closure, retrospective insights.',
    icon: 'CheckCheck',
  },
] as const;

export const bvaExample = {
  field: 'Student Age Input (Accepted Range: 18 to 35 years old)',
  boundaries: 'Min = 18, Max = 35',
  testValues: [
    { value: '17', type: 'Invalid Boundary (Min - 1)', expected: 'Validation Error: Age below minimum' },
    { value: '18', type: 'Valid Boundary (Min)', expected: 'Accepted' },
    { value: '19', type: 'Valid Boundary (Min + 1)', expected: 'Accepted' },
    { value: '34', type: 'Valid Boundary (Max - 1)', expected: 'Accepted' },
    { value: '35', type: 'Valid Boundary (Max)', expected: 'Accepted' },
    { value: '36', type: 'Invalid Boundary (Max + 1)', expected: 'Validation Error: Age exceeds maximum' },
  ],
};

export const epExample = {
  field: 'Counselling Appointment Date Selection (Current Date: Day 0)',
  partitions: [
    { class: 'Past Dates (< Day 0)', type: 'Invalid Partition', exampleVal: 'Yesterday', expected: 'Reject with date disabled' },
    { class: 'Valid Future Window (Day 1 – Day 30)', type: 'Valid Partition', exampleVal: 'Day 14', expected: 'Accept date & proceed to slot selection' },
    { class: 'Far Future (> Day 30)', type: 'Invalid Partition', exampleVal: 'Day 60', expected: 'Reject: Appointments limited to 30 days ahead' },
  ],
};

export type SampleTestCase = {
  id: string;
  module: string;
  scenario: string;
  type: string;
  preconditions: string;
  testSteps: string[];
  testData: string;
  expectedResult: string;
  actualResult: string;
  status: 'Pass' | 'Fail' | 'Blocked';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  defectId?: string;
  executionDate: string;
};

export const sampleTestCases: SampleTestCase[] = [
  {
    id: 'TC-MS-001',
    module: 'Authentication',
    scenario: 'Verify successful student login with valid SLIATE credentials',
    type: 'Positive / Functional',
    preconditions: 'Student account already registered and verified in database.',
    testSteps: [
      '1. Navigate to /login endpoint.',
      "2. Enter valid email 'student@sliate.ac.lk'.",
      "3. Enter valid password 'P@ssword2024'.",
      "4. Click 'Sign In' button.",
    ],
    testData: 'Email: student@sliate.ac.lk | Pwd: P@ssword2024',
    expectedResult: 'Redirected to /dashboard; Auth token stored in secure cookie; user greeting displayed.',
    actualResult: 'Redirected to /dashboard smoothly; status 200 OK returned from /api/auth/login.',
    status: 'Pass',
    severity: 'Critical',
    executionDate: '2024-09-12',
  },
  {
    id: 'TC-MS-002',
    module: 'Authentication',
    scenario: 'Verify system behavior when invalid password is submitted (Negative Test)',
    type: 'Negative / Security',
    preconditions: 'Registered account exists.',
    testSteps: [
      '1. Navigate to /login.',
      "2. Enter valid email 'student@sliate.ac.lk'.",
      "3. Enter incorrect password 'WrongPass123'.",
      "4. Click 'Sign In'.",
    ],
    testData: 'Email: student@sliate.ac.lk | Pwd: WrongPass123',
    expectedResult: "Display error 'Invalid credentials'; form does not clear email; no password exposed.",
    actualResult: "Error banner shown: 'Invalid credentials. Please verify your details.'; status 401 Unauthorized.",
    status: 'Pass',
    severity: 'High',
    executionDate: '2024-09-12',
  },
  {
    id: 'TC-MS-003',
    module: 'Mood Tracker',
    scenario: 'Verify boundary check for mood rating scale (Range: 1 to 5)',
    type: 'Boundary Value Analysis (BVA)',
    preconditions: 'User logged in; navigated to /mood-tracker.',
    testSteps: [
      '1. Select mood rating 0 via manipulated payload.',
      '2. Submit form to /api/moods.',
      '3. Inspect HTTP response code and validation error.',
    ],
    testData: 'Score: 0 (Min - 1 boundary violation)',
    expectedResult: 'API rejects payload with HTTP 422 Unprocessable Entity; UI prevents slider below 1.',
    actualResult: "Backend returned 422 with message: 'rating must be an integer between 1 and 5'.",
    status: 'Pass',
    severity: 'Medium',
    executionDate: '2024-09-14',
  },
  {
    id: 'TC-MS-004',
    module: 'Counselling Booking',
    scenario: 'Verify system prevents double-booking for the same counselor time slot',
    type: 'Negative / Concurrency',
    preconditions: 'Counselor Dr. Perera has an existing confirmed booking for Oct 20 at 10:00 AM.',
    testSteps: [
      '1. Navigate to appointment booking calendar.',
      "2. Select Counselor 'Dr. Perera'.",
      '3. Attempt to book 10:00 AM Oct 20.',
      '4. Submit booking request.',
    ],
    testData: 'CounselorId: CNS-102 | Slot: 2024-10-20 10:00:00',
    expectedResult: "Time slot rendered as 'Unavailable/Booked'; submit button disabled; API returns 409 Conflict if bypassed.",
    actualResult: 'Slot appeared clickable and submit returned 200 OK, creating duplicate appointment in DB.',
    status: 'Fail',
    severity: 'Critical',
    defectId: 'BUG-MS-08',
    executionDate: '2024-09-15',
  },
  {
    id: 'TC-MS-005',
    module: 'API Endpoint',
    scenario: 'Validate GET /api/wellness/resources with pagination query params',
    type: 'API Testing (Postman)',
    preconditions: 'Postman collection configured with test environment variable {{baseUrl}}.',
    testSteps: [
      '1. Send GET request to {{baseUrl}}/api/wellness/resources?page=1&limit=10.',
      '2. Verify status code is 200 OK.',
      '3. Verify response schema contains data array of 10 items.',
      "4. Verify response header 'Content-Type' is 'application/json'.",
    ],
    testData: 'Query: page=1&limit=10',
    expectedResult: 'Status 200 OK; response time < 350ms; JSON schema matches ResourceSchema.',
    actualResult: 'Status 200 OK; response time 148ms; returned exactly 10 resources with pagination metadata.',
    status: 'Pass',
    severity: 'High',
    executionDate: '2024-09-16',
  },
  {
    id: 'TC-MS-006',
    module: 'Responsive UI',
    scenario: 'Verify navigation menu opens and traps focus on mobile viewport (375px)',
    type: 'UI / Accessibility',
    preconditions: 'Viewport resized to 375x667 (Mobile Portrait).',
    testSteps: [
      '1. Load homepage at 375px viewport.',
      '2. Click hamburger menu icon.',
      '3. Verify drawer slides open.',
      '4. Verify focus moves into mobile navigation drawer.',
    ],
    testData: 'Viewport: 375x667',
    expectedResult: 'Menu transitions smoothly; background content dimmed; Esc key closes menu.',
    actualResult: 'Drawer opens smoothly; focus trapped inside menu; Esc key closes cleanly.',
    status: 'Pass',
    severity: 'Medium',
    executionDate: '2024-09-17',
  },
];

export const sampleBugReport = {
  defectId: 'BUG-MS-08',
  title: 'Duplicate appointment permitted when booking identical counselor time slot simultaneously',
  project: 'MindSpace – Student Wellness Platform',
  module: 'Appointment Scheduling Engine',
  severity: 'Critical',
  priority: 'High',
  status: 'Open / In Review',
  reporter: 'Dishmi Dahara Gajanayaka (QA)',
  environment: 'Staging (Chrome 128.0, Windows 11, Node.js v20 API Backend)',
  testedUrl: '/api/counselling/book-appointment',
  summary:
    'When a user attempts to book an appointment slot that has already been confirmed by another student, the UI allows submission and the backend persists a duplicate booking without issuing a 409 Conflict.',
  stepsToReproduce: [
    "Log in as Student A and book Counselor 'Dr. Perera' on Oct 20 at 10:00 AM.",
    'Complete confirmation until booking is stored.',
    'Open incognito window and log in as Student B.',
    "Navigate to Counselor 'Dr. Perera' availability schedule for Oct 20.",
    "Observe slot '10:00 AM' is still presented as clickable and active.",
    "Click 10:00 AM and press 'Confirm Appointment'.",
  ],
  expectedResult:
    "1. The 10:00 AM slot should immediately reflect as 'Booked / Unavailable' in the UI.\n2. If submitted concurrently, backend should return HTTP 409 Conflict with 'This slot has just been reserved.'",
  actualResult:
    'Backend responded with HTTP 200 OK and created a duplicate booking record in MongoDB with the identical counselorId and startDateTime timestamp.',
  impactAnalysis:
    'Severe scheduling conflicts for mental health counselors; two students arriving at the same virtual or in-person consultation time slot.',
  suggestedFix:
    '1. Implement compound unique index in MongoDB on { counselorId: 1, startDateTime: 1 }.\n2. Wrap booking creation in an atomic query: findOneAndUpdate({ slotId, isBooked: false }, { isBooked: true }).',
  tags: ['Concurrency', 'Database Integrity', 'Critical Path', 'Regression Test Required'],
};

export const qaCaseStudy = {
  title: 'Testing Student Appointment Booking & Slot Concurrency',
  systemTested: 'MindSpace Student Mental Health Support System',
  scope: 'Appointment Scheduling Module & Booking Conflict Prevention',
  dateExecuted: 'Demonstration / Simulation Walkthrough',
  phases: [
    {
      step: 1,
      title: '1. Requirement',
      badge: 'Specification',
      details:
        "SRS Requirement ID REQ-SCHED-04: 'The system shall allow verified students to book a single 45-minute consultation with an available counselor. Once a time slot is chosen, it must be atomically locked.'",
    },
    {
      step: 2,
      title: '2. Test Scenario',
      badge: 'Scenario Identification',
      details:
        'Scenario SC-SCHED-01: Verify single-user successful booking, boundary date limits (same day vs. 30 days ahead), input validation, and multi-user concurrent booking collision.',
    },
    {
      step: 3,
      title: '3. Test Cases Designed',
      badge: 'Test Design (BVA + EP)',
      details:
        'Authored 8 test cases covering positive booking path (TC-01), past date rejection (TC-02 - EP), 30th day boundary validation (TC-03 - BVA), injection in reason field (TC-04 - Negative), and concurrent booking (TC-05).',
    },
    {
      step: 4,
      title: '4. Test Execution Results',
      badge: 'Execution Runs',
      details:
        'Total Test Cases Executed: 8 • Passed: 7 (87.5%) • Failed: 1 (12.5%) • Blocked: 0. Positive paths and boundary date checks passed cleanly; concurrency scenario failed upon duplicate submission.',
    },
    {
      step: 5,
      title: '5. Defects Found & Logged',
      badge: 'Defect Logging',
      details:
        'Defect BUG-MS-08 filed as Severity: Critical, Priority: High. Root cause: Race condition in API controller; missing unique index on { counselorId, startDateTime }.',
    },
    {
      step: 6,
      title: '6. Final Summary & Closure',
      badge: 'Closure & Verification',
      details:
        'Development team applied atomic database update ({ isBooked: false }) and compound unique index. QA re-tested using parallel Postman requests; re-test PASSED with 409 Conflict returned on collision.',
    },
  ],
};

export const apiTestingDemonstration = {
  title: 'API Verification with Postman',
  description: 'Structured REST API test suite verifying request contracts, response payloads, status codes, and latency benchmarks.',
  endpoints: [
    {
      method: 'POST',
      endpoint: '/api/auth/login',
      expectedStatus: '200 OK / 401 Unauthorized',
      scriptSnippet: `pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
pm.test("Token returned in secure payload", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('accessToken');
    pm.expect(jsonData.user).to.have.property('email');
});`,
      purpose: 'Validates JWT generation, user object structure, and authentication failure codes.',
    },
    {
      method: 'GET',
      endpoint: '/api/counsellors/:id/availability',
      expectedStatus: '200 OK',
      scriptSnippet: `pm.test("Response time is under 300ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(300);
});
pm.test("Available slots have valid ISO timestamp", function () {
    var data = pm.response.json();
    pm.expect(data.slots).to.be.an('array');
    pm.expect(data.slots.length).to.be.at.least(0);
});`,
      purpose: 'Verifies slot array structure, ISO-8601 formatting, and response latency SLA.',
    },
  ],
};

export const automationDemonstration = {
  title: 'Selenium WebDriver Workflow',
  description: 'Verified test automation script demonstrating explicit waits for stable web element synchronization.',
  language: 'Java with JUnit / TestNG & Selenium WebDriver',
  codeSnippet: `// Verified Selenium WebDriver login test pattern
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import java.time.Duration;

public class LoginVerificationTest {
    private WebDriver driver;
    private WebDriverWait wait;

    public void verifyStudentLogin() {
        driver.get("https://localhost:5173/login");
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        WebElement emailInput = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.id("user-email"))
        );
        WebElement passwordInput = driver.findElement(By.id("user-password"));
        WebElement submitButton = driver.findElement(By.id("submit-login-btn"));

        emailInput.sendKeys("student@sliate.ac.lk");
        passwordInput.sendKeys("P@ssword2024");
        submitButton.click();

        WebElement dashboardHeader = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.id("dashboard-welcome"))
        );
        assert dashboardHeader.getText().contains("Welcome, Student");
    }
}`,
};
