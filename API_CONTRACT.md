# PeopleOps API contract

This describes the future MySQL-backed HTTP API. The frontend runs on asynchronous mock services. Firebase sign-in and existing photo upload still run through their current providers.

- Base URL in development is `http://localhost:5000/api`. All paths below are relative to it.
- Send `Authorization: Bearer <token>` for protected requests. The backend must verify the token and check the user's role for each operation.
- Send JSON bodies with `Content-Type: application/json`. Field names in JSON are snake_case. The service mappers turn them into the existing React fields and display labels.
- Use strings for MySQL BIGINT identifiers in JSON. Use `YYYY-MM-DD` for calendar dates, `HH:mm:ss` for local attendance times, and UTC ISO timestamps for events and audit fields.
- Lists accept `page` (default 1) and `limit` (default 50, maximum 100). Example: `{"data":[<row>],"meta":{"page":1,"limit":50,"total":1}}`, with `total` counted after filtering and before pagination. A single result is `{"data":<row>}`.
- Status codes normally use `200` for reads, updates, actions and deletes, and `201` for creates. Fetch or mutation errors use the same JSON envelope. Include field details when useful.


```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Review the highlighted fields.",
    "details": {
      "email": "Enter a valid work email."
    }
  }
}
```

Common errors are `400 BAD_REQUEST`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 CONFLICT`, `422 VALIDATION_ERROR`, and `500 INTERNAL_ERROR`. Never return SQL statements, password hashes, or stack traces.

## Auth

These are the proposed endpoints if login moves to the future backend. Current login, registration, logout and profile continue using Firebase. You can also keep Firebase and verify its ID tokens on protected requests. The existing public registration flow uploads a photo directly to its image provider. A backend registration would receive the resulting URL. Only the server sets roles.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `POST /auth/login` | None | `{"email":"hr@example.com","password":"example-password"}` | `200` `{"data":{"access_token":"example-token","user":{"id":"9","name":"HR Admin","email":"hr@example.com","role":"hr"}}}` |
| `POST /auth/register` | None | `{"name":"Amelia Chen","email":"amelia.chen@example.com","password":"example-password","photo_url":"https://example.com/amelia.jpg"}` | `201` `{"data":{"access_token":"example-token","user":{"id":"10","name":"Amelia Chen","email":"amelia.chen@example.com","role":"employee"}}}` |
| `GET /auth/me` | None | None | `200` `{"data":{"id":"9","name":"HR Admin","email":"hr@example.com","role":"hr"}}` |
| `POST /auth/logout` | None | None | `200` `{"data":{"signed_out":true}}` |

Sample error, `401`:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Email or password is incorrect."
  }
}
```

## Departments

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /departments` | `page`, `limit` | None | `200` department list below |


```json
{
  "data": [
    {
      "id": "1",
      "name": "Engineering",
      "description": "Builds and maintains products."
    }
  ],
  "meta": {
    "page": 1,
    "limit": 50,
    "total": 1
  }
}
```

Sample error, `403`: `{"error":{"code":"FORBIDDEN","message":"You do not have access to departments."}}`

## Employees

The server generates an employee code when omitted. Use either `designation_id` or `designation_title`. A title can be resolved or created in the chosen department by an authorized employee-directory editor. Return both IDs and joined display names. The attendance block is a computed summary for the details drawer. A delete archives the employee and keeps HR history.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /employees` | `page`, `limit`, `department_id`, `department` (name), `status` (`active`, `on_leave`, `inactive`), `search`. | None | `200` list example below |
| `GET /employees/:id` | None | None | `200` single result below |
| `POST /employees` | None | `{"name":"Amelia Chen","email":"amelia.chen@example.com","phone":"+1 (202) 555-0100","department_id":"1","designation_title":"Frontend Engineer","join_date":"2026-10-01","salary":55000,"status":"active"}` | `201` single result below |
| `PATCH /employees/:id` | None | `{"status":"on_leave"}` | `200` update example below |
| `DELETE /employees/:id` | None | None | `200` `{"data":{"id":"101","deleted":true}}` |
| `POST /employees/bulk-delete` | None. | `{"ids":["101","102"]}` | `200` `{"data":{"ids":["101","102"],"deleted":true}}` |

Sample single success JSON:

```json
{
  "data": {
    "id": "101",
    "employee_code": "EMP-001",
    "name": "Amelia Chen",
    "email": "amelia.chen@example.com",
    "phone": "+1 (202) 555-0100",
    "department_id": "1",
    "department_name": "Engineering",
    "designation_id": "3",
    "designation_title": "Frontend Engineer",
    "join_date": "2026-10-01",
    "salary": 55000,
    "status": "active",
    "photo_url": null,
    "address": null,
    "location": "New York",
    "attendance": {
      "present": 18,
      "absent": 1,
      "leave_taken": 2,
      "leave_remaining": 18
    }
  }
}
```

List example: `{"data":[{"id":"101","employee_code":"EMP-001","name":"Amelia Chen","email":"amelia.chen@example.com","phone":"+1 (202) 555-0100","department_id":"1","department_name":"Engineering","designation_id":"3","designation_title":"Frontend Engineer","join_date":"2026-10-01","salary":55000,"status":"active","photo_url":null,"address":null,"location":"New York","attendance":{"present":18,"absent":1,"leave_taken":2,"leave_remaining":18}}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"101","employee_code":"EMP-001","name":"Amelia Chen","email":"amelia.chen@example.com","phone":"+1 (202) 555-0100","department_id":"1","department_name":"Engineering","designation_id":"3","designation_title":"Frontend Engineer","join_date":"2026-10-01","salary":55000,"status":"on_leave","photo_url":null,"address":null,"location":"New York","attendance":{"present":18,"absent":1,"leave_taken":2,"leave_remaining":18}}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Employees record was not found."
  }
}
```

## Attendance

The service derives work hours from the time fields. Store missing times as null. Use a unique key on employee and date.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /attendance` | `page`, `limit`, `employee_id`, `date` (`YYYY-MM-DD`), `month` (`YYYY-MM`), `department` (name), `status` (`present`, `late`, `absent`, `half_day`), `search`. | None | `200` list example below |
| `GET /attendance/:id` | None | None | `200` single result below |
| `POST /attendance` | None | `{"employee_id":"101","date":"2026-12-06","check_in":"09:00:00","check_out":"17:00:00","status":"present"}` | `201` single result below |
| `PATCH /attendance/:id` | None | `{"check_in":"09:24:00","status":"late"}` | `200` update example below |
| `DELETE /attendance/:id` | None | None | `200` `{"data":{"id":"201","deleted":true}}` |
| `PUT /attendance/mark` | None. | `{"employee_id":"101","date":"2026-12-06","check_in":"09:00:00","check_out":"17:00:00","status":"present"}` | `200` single result below |

Sample single success JSON:

```json
{
  "data": {
    "id": "201",
    "employee_id": "101",
    "employee_name": "Amelia Chen",
    "department_name": "Engineering",
    "date": "2026-12-06",
    "check_in": "09:00:00",
    "check_out": "17:00:00",
    "work_hours": 8,
    "status": "present"
  }
}
```

List example: `{"data":[{"id":"201","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","date":"2026-12-06","check_in":"09:00:00","check_out":"17:00:00","work_hours":8,"status":"present"}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"201","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","date":"2026-12-06","check_in":"09:24:00","check_out":"17:00:00","work_hours":8,"status":"late"}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Attendance record was not found."
  }
}
```

## Leaves

New requests default to pending. The server calculates the requested days and checks for overlapping pending or approved requests. Generic PATCH is for permitted request edits. Decision actions derive the reviewer from the bearer token. Update the leave balance and the request in one approval transaction.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /leaves` | `page`, `limit`, `employee_id`, `department` (name), `status` (`pending`, `approved`, `rejected`), `from`, `to` (inclusive overlap), `search`. | None | `200` list example below |
| `GET /leaves/:id` | None | None | `200` single result below |
| `POST /leaves` | None | `{"employee_id":"101","leave_type_id":"1","from_date":"2026-12-10","to_date":"2026-12-11","reason":"Family trip"}` | `201` single result below |
| `PATCH /leaves/:id` | None | `{"reason":"Updated travel plans"}` | `200` update example below |
| `DELETE /leaves/:id` | None | None | `200` `{"data":{"id":"301","deleted":true}}` |
| `GET /leaves/types` | `page`, `limit`. | None | `200` `{"data":[{"id":"1","name":"Annual","days_per_year":20}],"meta":{"page":1,"limit":50,"total":1}}` |
| `GET /leaves/balances/summary` | `year` (default current year) | None | `200` `{"data":{"year":2026,"days_per_year":20,"total_days":320,"used_days":28,"available_days":292}}` |
| `POST /leaves/:id/approve` | None. | None | `200` `{"data":{"id":"301","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","leave_type_id":"1","leave_type_name":"Annual","from_date":"2026-12-10","to_date":"2026-12-11","days":2,"reason":"Family trip","status":"approved","approved_by":"9"}}` |
| `POST /leaves/:id/reject` | None. | None | `200` `{"data":{"id":"301","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","leave_type_id":"1","leave_type_name":"Annual","from_date":"2026-12-10","to_date":"2026-12-11","days":2,"reason":"Family trip","status":"rejected","approved_by":"9"}}` |

Sample single success JSON:

```json
{
  "data": {
    "id": "301",
    "employee_id": "101",
    "employee_name": "Amelia Chen",
    "department_name": "Engineering",
    "leave_type_id": "1",
    "leave_type_name": "Annual",
    "from_date": "2026-12-10",
    "to_date": "2026-12-11",
    "days": 2,
    "reason": "Family trip",
    "status": "pending",
    "approved_by": null
  }
}
```

List example: `{"data":[{"id":"301","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","leave_type_id":"1","leave_type_name":"Annual","from_date":"2026-12-10","to_date":"2026-12-11","days":2,"reason":"Family trip","status":"pending","approved_by":null}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"301","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","leave_type_id":"1","leave_type_name":"Annual","from_date":"2026-12-10","to_date":"2026-12-11","days":2,"reason":"Updated travel plans","status":"pending","approved_by":null}}`

Sample error, `409`:

```json
{
  "error": {
    "code": "CONFLICT",
    "message": "This leave request has already been reviewed."
  }
}
```

## Payroll

The backend calculates net salary. The mapper combines the numeric month and year for the HTML month picker. A payslip preview returns JSON for the current dialog.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /payroll` | `page`, `limit`, `employee_id`, `month` (`YYYY-MM`), `department` (name), `status` (`paid`, `pending`), `search`. | None | `200` list example below |
| `GET /payroll/:id` | None | None | `200` single result below |
| `POST /payroll` | None | `{"employee_id":"101","year":2026,"month":12,"basic_salary":4583,"allowances":200,"deductions":733,"status":"pending"}` | `201` single result below |
| `PATCH /payroll/:id` | None | `{"status":"paid","paid_at":"2026-12-24T12:00:00Z"}` | `200` update example below |
| `DELETE /payroll/:id` | None | None | `200` `{"data":{"id":"401","deleted":true}}` |
| `GET /payroll/:id/payslip` | None. | None | `200` single result below |

Sample single success JSON:

```json
{
  "data": {
    "id": "401",
    "employee_id": "101",
    "employee_name": "Amelia Chen",
    "department_name": "Engineering",
    "year": 2026,
    "month": 12,
    "basic_salary": 4583,
    "allowances": 200,
    "deductions": 733,
    "net_salary": 4050,
    "status": "pending",
    "paid_at": null
  }
}
```

List example: `{"data":[{"id":"401","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","year":2026,"month":12,"basic_salary":4583,"allowances":200,"deductions":733,"net_salary":4050,"status":"pending","paid_at":null}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"401","employee_id":"101","employee_name":"Amelia Chen","department_name":"Engineering","year":2026,"month":12,"basic_salary":4583,"allowances":200,"deductions":733,"net_salary":4050,"status":"paid","paid_at":"2026-12-24T12:00:00Z"}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Payroll record was not found."
  }
}
```

## Tasks

Rating is optional and belongs to this task. Period-based performance reviews have their own table and are outside the current frontend flow.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /tasks` | `page`, `limit`, `employee_id` (assignee), `department` (name), `priority` (`low`, `medium`, `high`), `status` (`todo`, `in_progress`, `done`, `blocked`), `search`. | None | `200` list example below |
| `GET /tasks/:id` | None | None | `200` single result below |
| `POST /tasks` | None | `{"title":"Review onboarding checklist","description":"Check all new hire documents.","assignee_id":"101","priority":"medium","due_date":"2026-12-10","progress":0,"rating":null,"status":"todo"}` | `201` single result below |
| `PATCH /tasks/:id` | None | `{"status":"done","progress":100,"rating":4.5}` | `200` update example below |
| `DELETE /tasks/:id` | None | None | `200` `{"data":{"id":"501","deleted":true}}` |

Sample single success JSON:

```json
{
  "data": {
    "id": "501",
    "title": "Review onboarding checklist",
    "description": "Check all new hire documents.",
    "assignee_id": "101",
    "assignee_name": "Amelia Chen",
    "department_name": "Engineering",
    "priority": "medium",
    "due_date": "2026-12-10",
    "progress": 0,
    "rating": null,
    "status": "todo"
  }
}
```

List example: `{"data":[{"id":"501","title":"Review onboarding checklist","description":"Check all new hire documents.","assignee_id":"101","assignee_name":"Amelia Chen","department_name":"Engineering","priority":"medium","due_date":"2026-12-10","progress":0,"rating":null,"status":"todo"}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"501","title":"Review onboarding checklist","description":"Check all new hire documents.","assignee_id":"101","assignee_name":"Amelia Chen","department_name":"Engineering","priority":"medium","due_date":"2026-12-10","progress":100,"rating":4.5,"status":"done"}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Tasks record was not found."
  }
}
```

## Reports

The UI reads four built-in report types: attendance, payroll, leaves and tasks. Series values represent counts for attendance and tasks, USD net salary for payroll, and leave days for leave. Request overlap determines how many leave days fall in the range. CRUD describes optional report presets, which can be stored separately later. CSV is generated by the frontend from the returned series.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /reports` | `page`, `limit`, `from`, `to` (`YYYY-MM-DD`, inclusive), `department` (name). | None | `200` list example below |
| `GET /reports/:id` | None | None | `200` single result below |
| `POST /reports` | None | `{"source":"attendance","title":"Attendance detail","description":"A saved attendance report."}` | `201` single result below with the new preset ID, title and description |
| `PATCH /reports/:id` | None | `{"title":"Daily attendance"}` | `200` update example below |
| `DELETE /reports/:id` | None | None | `200` `{"data":{"id":"attendance","deleted":true}}` |

Sample single success JSON:

```json
{
  "data": {
    "id": "attendance",
    "source": "attendance",
    "title": "Attendance",
    "description": "Daily attendance and punctuality.",
    "record_count": 19,
    "series": [
      {
        "name": "Present",
        "value": 16
      },
      {
        "name": "Late",
        "value": 2
      },
      {
        "name": "Absent",
        "value": 1
      },
      {
        "name": "Half Day",
        "value": 0
      }
    ]
  }
}
```

List example: `{"data":[{"id":"attendance","source":"attendance","title":"Attendance","description":"Daily attendance and punctuality.","record_count":19,"series":[{"name":"Present","value":16},{"name":"Late","value":2},{"name":"Absent","value":1},{"name":"Half Day","value":0}]}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"attendance","source":"attendance","title":"Daily attendance","description":"Daily attendance and punctuality.","record_count":19,"series":[{"name":"Present","value":16},{"name":"Late","value":2},{"name":"Absent","value":1},{"name":"Half Day","value":0}]}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Reports record was not found."
  }
}
```

## Dashboard activity

The overview reads activity inside the summary endpoint. The activity CRUD surface is available for optional manually curated activity later. Automatic events can be derived from source records.

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /dashboard/activity` | `page`, `limit`, `type` (`hire`, `leave`, `task`), `search`. | None | `200` list example below |
| `GET /dashboard/activity/:id` | None | None | `200` single result below |
| `POST /dashboard/activity` | None | `{"employee_id":"101","employee_name":"Amelia Chen","detail":"Joined Engineering","date":"2026-10-01","occurred_at":"2026-10-01","event_type":"hire"}` | `201` single result below |
| `PATCH /dashboard/activity/:id` | None | `{"detail":"Joined the Engineering team"}` | `200` update example below |
| `DELETE /dashboard/activity/:id` | None | None | `200` `{"data":{"id":"hire-101","deleted":true}}` |

Sample single success JSON:

```json
{
  "data": {
    "id": "hire-101",
    "employee_id": "101",
    "employee_name": "Amelia Chen",
    "detail": "Joined Engineering",
    "date": "2026-10-01",
    "occurred_at": "2026-10-01",
    "event_type": "hire"
  }
}
```

List example: `{"data":[{"id":"hire-101","employee_id":"101","employee_name":"Amelia Chen","detail":"Joined Engineering","date":"2026-10-01","occurred_at":"2026-10-01","event_type":"hire"}],"meta":{"page":1,"limit":50,"total":1}}`

Update example: `{"data":{"id":"hire-101","employee_id":"101","employee_name":"Amelia Chen","detail":"Joined the Engineering team","date":"2026-10-01","occurred_at":"2026-10-01","event_type":"hire"}}`

Sample error, `404`:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Activity record was not found."
  }
}
```

## Dashboard summary

| Method and path | Query | Request body | Sample success |
|---|---|---|---|
| `GET /dashboard/summary` | `days` (1–90, default 7), `date` (default today) | None | `200` summary below |


```json
{
  "data": {
    "total_employees": 18,
    "present_today": 16,
    "on_leave": 2,
    "open_tasks": 13,
    "attendance_trend": [
      {
        "name": "12-06",
        "value": 16
      }
    ],
    "department_distribution": [
      {
        "name": "Engineering",
        "value": 4
      }
    ],
    "recent_activity": [
      {
        "id": "hire-101",
        "employee_id": "101",
        "employee_name": "Amelia Chen",
        "detail": "Joined Engineering",
        "date": "2026-10-01",
        "occurred_at": "2026-10-01",
        "event_type": "hire"
      }
    ],
    "new_hires": [
      {
        "id": "101",
        "employee_code": "EMP-001",
        "name": "Amelia Chen",
        "email": "amelia.chen@example.com",
        "phone": "+1 (202) 555-0100",
        "department_id": "1",
        "department_name": "Engineering",
        "designation_id": "3",
        "designation_title": "Frontend Engineer",
        "join_date": "2026-10-01",
        "salary": 55000,
        "status": "active",
        "photo_url": null,
        "address": null,
        "location": "New York",
        "attendance": {
          "present": 18,
          "absent": 1,
          "leave_taken": 2,
          "leave_remaining": 18
        }
      }
    ],
    "pending_leaves": [
      {
        "id": "301",
        "employee_id": "101",
        "employee_name": "Amelia Chen",
        "department_name": "Engineering",
        "leave_type_id": "1",
        "leave_type_name": "Annual",
        "from_date": "2026-12-10",
        "to_date": "2026-12-11",
        "days": 2,
        "reason": "Family trip",
        "status": "pending",
        "approved_by": null
      }
    ]
  }
}
```

Sample error, `401`: `{"error":{"code":"UNAUTHORIZED","message":"Sign in to access the dashboard."}}`

## Connecting the backend later

1. Run the MySQL schema through your migration process after reviewing the commented draft in `src/database/schema.sql`.
2. Implement the endpoints and test the response shapes. Keep authorization and business rules on the backend.
3. In the service files, enable the commented Axios calls behind a `VITE_USE_MOCK` branch. Import `apiClient` and the mapper helpers shown in the comments. Set the base URL and provide a token getter with `setAccessTokenProvider`. The flag is reserved for that cutover. The current frontend always uses mock services.
4. Test with `VITE_USE_MOCK=false` once the real service branches are wired. The hooks can keep consuming the same envelopes. Existing mock records live in browser storage per Firebase account and are not migrated into MySQL.

