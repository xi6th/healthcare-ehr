# MediPulse.ai: Electronic Health Records

A front-end prototype of an Electronic Health Records (EHR) system, with sign-up and password reset, a separate portal for each role, patient management, a blood donor register, a simulated live vitals monitor and AI-assisted clinical note drafting.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)

> [!WARNING]
> **This is a demo, not a medical system.** It has no database, no real authentication and no server-side access control; the role restrictions run in the browser. Never enter real patient information. See [Limitations and security](#limitations-and-security).

## Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Quick start](#quick-start)
- [Accounts](#accounts)
- [Configuration](#configuration)
- [AI clinical notes](#ai-clinical-notes)
- [Architecture](#architecture)
- [Routes](#routes)
- [Roles and permissions](#roles-and-permissions)
- [Data and persistence](#data-and-persistence)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Limitations and security](#limitations-and-security)
- [Roadmap](#roadmap)
- [Credits](#credits)

## Screenshots

All names and records shown are demo data.

### Sign in and accounts

![Sign-in page with demo accounts](docs/screenshots/login.png)

<table>
  <tr>
    <th width="33%">Sign up</th>
    <th width="33%">Reset password</th>
    <th width="33%">Access denied</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/signup.png" alt="Sign-up form with organisation, name, email and password"></td>
    <td><img src="docs/screenshots/forgot-password.png" alt="Reset password form"></td>
    <td><img src="docs/screenshots/access-denied.png" alt="Access denied screen"></td>
  </tr>
</table>

### Clinical work

<table>
  <tr>
    <th width="50%">Patient records</th>
    <th width="50%">Live vitals</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/patients.png" alt="Patient records"></td>
    <td><img src="docs/screenshots/live-vitals.png" alt="Live vitals"></td>
  </tr>
  <tr>
    <th width="50%">Appointments</th>
    <th width="50%">Lab results</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/appointments.png" alt="Appointments"></td>
    <td><img src="docs/screenshots/lab-results.png" alt="Lab results"></td>
  </tr>
</table>

### Live vitals in fullscreen

Readings refresh every 3 seconds, and the view follows the light or dark theme. All readings are simulated.

![Animated fullscreen live vitals, switching from light to dark theme](docs/screenshots/live-vitals.gif)

### Patient record and transplant history

<table>
  <tr>
    <th width="50%">Patient record with blood details</th>
    <th width="50%">Transplant history</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/patient-record.png" alt="Patient record with blood details"></td>
    <td><img src="docs/screenshots/transplant-history.png" alt="Transplant history"></td>
  </tr>
</table>

### Blood donor register

Pick a patient to see compatible donors. This is a screening aid and does not replace a laboratory crossmatch.

![Blood donor register with matching donors for a demo patient](docs/screenshots/blood-donors.png)

### AI-assisted clinical note

This draft comes from the local template, with no API key set.

![Clinical note drafted for a demo patient](docs/screenshots/clinical-notes.png)

### Dark theme

![Patient records in the dark theme](docs/screenshots/dark-mode.png)

### Insights

Charts and figures for each role. The trend charts use invented sample history and are labelled as such.

![Doctor's Insights page](docs/screenshots/insights.png)

### Patient body map

![Body map with switchable body systems](docs/screenshots/body-map.png)

### Role dashboards

Each role signs in to its own portal, with its own sidebar.

<table>
  <tr>
    <th width="50%">Admin</th>
    <th width="50%">Doctor</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/dashboard-admin.png" alt="Admin"></td>
    <td><img src="docs/screenshots/dashboard-doctor.png" alt="Doctor"></td>
  </tr>
  <tr>
    <th width="50%">Nurse</th>
    <th width="50%">Receptionist</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/dashboard-nurse.png" alt="Nurse"></td>
    <td><img src="docs/screenshots/dashboard-reception.png" alt="Receptionist"></td>
  </tr>
</table>

<details>
<summary>Patient dashboard</summary>

![Patient dashboard](docs/screenshots/dashboard-patient.png)

</details>

## Features

### Sign in, sign up and password reset

All of these share one full-screen design with a live pulse, in light and dark themes.

- **Sign in** with a demo account or one you created.
- **Sign up** (`/signup`) with your organisation, name, email and a password of at least 8 characters. It creates a **patient** account only. The organisation is a label shown in Settings; it does not separate records.
- **Reset password** (`/forgot-password`) sets a new password on screen for an account created through sign-up. No email is sent.

### A portal for each role

**Admin**, **Doctor**, **Nurse**, **Front desk** and **Patient** each get their own sidebar, search results and dashboard. See [Roles and permissions](#roles-and-permissions) for who can open what.

- **Dashboard** (`/`): a greeting, three headline figures, current patients, progress, recent activity, a calendar of booked visits and quick links.
- **Insights** (`/insights`): charts for each role, an appointment board and doctor availability for the front desk, and health history for patients. The **Trends** charts are invented sample data.
- **Patient portal**: the patient's visits, medicines and results, and a body map with seven switchable body systems. All of it is sample information, because patient accounts are not linked to a patient record.

### Records you can create, edit and delete

Changes are saved in your browser.

| Area | What you can do |
| --- | --- |
| Patients | Manage demographics and records, filter, and add patients to monitoring |
| Appointments | Schedule, edit and cancel |
| Orders | Lab, imaging, medication, procedure and consult orders with Routine, Urgent or STAT priority |
| Lab results | Record values, units, reference ranges and doctor notes |
| Treatment plans | Diagnosis, goals, timeline and approval status |
| Staff | Directory with department, status and credentials |
| Roles | Role definitions with access levels |
| Users | Sign-in accounts (`/admin/users`) |
| Blood donors | Contact, blood type, antigen details and availability |
| Messages | Compose and edit, with Normal or Urgent priority |

Patients, appointments, orders, lab results, treatment plans, staff and roles also support **bulk actions** and **CSV export**. The blood donor register exports to CSV too.

### Dialysis, transplants and blood donors

Patient records hold dialysis sessions and transplant histories with donor details. The **Blood Donors** register suggests compatible donors for a patient, including rare types. It is a screening aid and does not replace a laboratory crossmatch.

### Live vitals

Heart rate, blood pressure, temperature, SpO2 and respiratory rate for monitored patients, refreshed every 3 seconds, with a fullscreen mode that has its own theme switch. The readings are **randomly simulated**, not from any device.

### AI-assisted clinical notes

Draft a SOAP-structured note from a short encounter summary and the selected patient's chart. It uses Claude when an API key is set, and a local template otherwise.

### Interface previews

These screens show the intended design using sample content, and are not functional workflows yet: Telemedicine, E-Prescribing, Consultants, Billing, Analytics, Quality Measures, Audit Logs and Settings. Settings shows the signed-in user's details but does not save changes.

## Quick start

**Requirements:** Node.js 18.18 or newer, and npm.

```bash
git clone https://github.com/xi6th/healthcare-ehr.git
cd healthcare-ehr
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) and sign in with a demo account, or create a patient account.

Sign-up and password reset need `localhost` or HTTPS. They are refused if you open the app over plain HTTP at a network address.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Accounts

### Demo accounts

The five demo accounts use the password **`password123`**.

| Role | Email | Name |
| --- | --- | --- |
| Admin | `admin@medipulse.ai` | System Administrator |
| Doctor | `doctor@medipulse.ai` | Dr. Sarah Reynolds |
| Nurse | `nurse@medipulse.ai` | Emily Chen |
| Receptionist | `reception@medipulse.ai` | Maria Garcia |
| Patient | `patient@medipulse.ai` | John Smith |

Users added in **User Management** also sign in with `password123`, whatever password is entered on the form.

### Accounts created through sign-up

These are patient accounts with their own password, saved in your browser. They work only in that browser. If an administrator changes the email address of one, reset its password before signing in with the new address.

## Configuration

The app runs with no configuration. To draft notes with Claude, create `.env.local` in the project root:

```bash
ANTHROPIC_API_KEY=your-api-key
# Optional
ANTHROPIC_MODEL=claude-sonnet-4-5
ANTHROPIC_VERSION=2023-06-01
```

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | No | none | Enables Claude drafts. Without it, a template draft is returned. |
| `ANTHROPIC_MODEL` | No | `claude-sonnet-4-5` | Model used for drafting |
| `ANTHROPIC_VERSION` | No | `2023-06-01` | Anthropic API version header |

`.env*` files are ignored by Git. Keep your key out of the repository.

## AI clinical notes

1. Open **Clinical Notes** and select a patient.
2. Enter an encounter summary of more than 10 characters.
3. Generate the draft.
4. Review every section. Drafts are **not saved** by the app.

### API reference

`POST /api/ai/note`

```bash
curl -X POST http://localhost:3000/api/ai/note \
  -H 'Content-Type: application/json' \
  -d '{
    "noteType": "SOAP",
    "patientId": "<patient id from src/data/mock.ts>",
    "summary": "Follow-up visit, reports intermittent chest discomfort."
  }'
```

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `patientId` | string | Yes | Looked up in the seed data only |
| `summary` | string | Yes | At least 10 characters |
| `noteType` | string | No | Defaults to `SOAP` |
| `existing` | object | No | Current `subjective`, `objective`, `assessment`, `plan` |

Response:

```json
{
  "noteType": "SOAP",
  "subjective": "...",
  "objective": "...",
  "assessment": "...",
  "plan": "...",
  "disclaimer": "AI-generated draft. Review for clinical accuracy before saving.",
  "provider": "claude"
}
```

`provider` is `claude` or `mock`. Missing or short input returns `400` with an `error` message.

When Claude is enabled, the patient's name, MRN, age, gender, condition, vitals, labs, medications and allergies are sent to the Anthropic API, along with your summary and any existing note text.

## Architecture

```mermaid
flowchart LR
    subgraph Browser
        P["App Router pages<br/>app/"] --> V["Views and portals<br/>src/views, src/portals"]
        V --> A[AuthContext]
        V --> M[MonitoringContext]
        V --> S[SidebarContext]
        A <--> L[(localStorage)]
        M <--> L
        D["Seed data<br/>src/data/mock.ts"] --> M
        D --> V
    end
    V -- "POST /api/ai/note" --> R[Route handler]
    D --> R
    R -- "if API key is set" --> C[Anthropic API]
```

- **Pages are thin.** Each file in `app/` renders a view. Signed-in screens sit inside `AppLayout`; sign-in, sign-up, reset and access denied share `AuthLayout`.
- **State lives in React context.** `AuthContext` handles sign-in, sign-up, password reset and users, `MonitoringContext` holds clinical and administrative records, and `SidebarContext` handles layout.
- **There is one server endpoint**, the note drafting route. Everything else runs in the browser.

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 18, Tailwind CSS 3.4, shadcn/ui |
| Language | TypeScript (strict mode) |
| Charts | Recharts |
| Animation | Framer Motion |
| Icons | Lucide |

## Routes

| Route | Screen |
| --- | --- |
| `/login` | Sign in |
| `/signup` | Create a patient account |
| `/forgot-password` | Reset the password of a sign-up account |
| `/` | Dashboard for your role |
| `/insights` | Charts and figures for your role (**My health** for patients) |
| `/my/visits`, `/my/medicines`, `/my/results` | Patient's own pages |
| `/blood-donors`, `/blood-donors/new`, `/blood-donors/[id]/edit` | Blood donor register |
| `/patients`, `/patients/new`, `/patients/[id]/edit` | Patient records |
| `/vitals` | Live vitals |
| `/appointments`, `/appointments/new`, `/appointments/[id]/edit` | Appointments |
| `/orders`, `/orders/new`, `/orders/[id]/edit` | Orders |
| `/labs`, `/labs/new`, `/labs/[id]/edit` | Lab results |
| `/treatment-plans`, `/treatment-plans/new`, `/treatment-plans/[id]/edit` | Treatment plans |
| `/clinical-notes` | Clinical notes and AI drafting |
| `/messages`, `/messages/[id]` | Messages |
| `/api/ai/note` | Note drafting endpoint (`POST`) |
| `/staff`, `/staff/new`, `/staff/[id]/edit` | Staff |
| `/roles`, `/roles/new`, `/roles/[id]/edit` | Roles |
| `/admin/users`, `/admin/users/new`, `/admin/users/[id]/edit` | User accounts |
| `/telemedicine`, `/e-prescribing`, `/consultants` | Previews |
| `/billing`, `/analytics`, `/quality-measures`, `/audit-logs`, `/settings` | Previews |
| `/unauthorized` | Standalone access denied page |

## Roles and permissions

`src/lib/access.ts` states which pages each role can open. The sidebar, search, mobile menu, dashboard links and a page guard all follow it. Opening a blocked address shows the **Access denied** screen. Signed-out visitors to a portal page are sent to `/login`; sign-in, sign-up and password reset are open to anyone.

| Portal | Can open |
| --- | --- |
| Admin | Everything except the patient's own pages |
| Doctor | Dashboard, Insights, Settings, patients, vitals, notes, treatment plans, appointments, telemedicine, messages, prescribing, orders, lab results, blood donors, consultants |
| Nurse | Dashboard, Insights, Settings, patients, vitals, notes, appointments, messages, blood donors; lists only for orders, lab results and treatment plans |
| Front desk | Dashboard, Insights, Settings, patient list and registration, appointments, messages, billing |
| Patient | Dashboard, My health, their visits, medicines and results, Settings |

> [!IMPORTANT]
> **This is not security.** The check runs in the browser and all records are loaded there, so it can be bypassed. Real access control has to happen on a server.

Some buttons inside pages are still shown to roles that cannot use them; they lead to the Access denied screen. `AuthContext` also defines finer permissions, and the **Roles** screens edit role definitions; neither changes the page access above.

## Data and persistence

Seed data lives in `src/data/mock.ts`. It is demo content. On first use it is copied into your browser's `localStorage`:

| Key | Contents |
| --- | --- |
| `ehr_current_user` | Signed-in user |
| `ehr_users` | User accounts, with organisation and password hash for sign-up accounts |
| `ehr_patients` | Patients and vitals |
| `ehr_appointments` | Appointments |
| `ehr_orders` | Orders |
| `ehr_lab_results` | Lab results |
| `ehr_treatment_plans` | Treatment plans |
| `ehr_messages` | Messages |
| `ehr_staff` | Staff directory |
| `ehr_roles` | Role definitions |
| `ehr_blood_donors` | Blood donor register |

Data is **per browser** and is not shared between users or devices. To reset to the seed data, run this in the browser console and reload:

```js
Object.keys(localStorage)
  .filter(key => key.startsWith('ehr_'))
  .forEach(key => localStorage.removeItem(key));
```

Some screens read the seed data directly, so your edits may not appear on them. These include Clinical Notes, E-Prescribing, Consultants, Audit Logs, and the doctor and care-team pickers, which use the seed staff list.

## Project structure

```text
.
├── app/                  # Next.js routes
│   └── api/ai/note/      # Note drafting endpoint
├── src/
│   ├── components/       # Layout, sidebar, cards, charts, modals, shadcn/ui
│   ├── contexts/         # Auth, records and sidebar state
│   ├── data/             # Seed data and types
│   ├── lib/              # Navigation and role access
│   ├── portals/          # Admin, doctor, nurse, receptionist, patient
│   └── views/            # Screen components
├── public/anatomy/       # Body system drawings and their credits
├── tailwind.config.js
└── tsconfig.json         # "@/*" maps to "src/*"
```

## Deployment

The app is a standard Next.js project and can be deployed to [Vercel](https://vercel.com) or any Node.js host.

```bash
npm run build
npm run start
```

> [!CAUTION]
> `/api/ai/note` has **no authentication or rate limiting**. If you deploy with `ANTHROPIC_API_KEY` set, anyone who can reach the site can make requests billed to your key. Protect the endpoint first, or leave the key unset on public deployments.

## Limitations and security

This project is **not suitable for real patient data** and makes no HIPAA, GDPR or other compliance claim.

- Sign-in is checked in the browser; demo and admin-created accounts share one password
- Sign-up passwords are kept as SHA-256 hashes in `localStorage`, which is not secure password storage
- Password reset asks for no proof of ownership: anyone using the browser can reset a sign-up account
- Role restrictions are enforced in the browser only
- Records are stored unencrypted in `localStorage`
- There is no database, audit trail or backup
- The AI endpoint is open to any caller
- Notifications are visual only
- There are no automated tests

## Roadmap

Suggested next steps toward a real application:

- [ ] Server-side authentication and sessions
- [ ] Email verification and emailed password reset links
- [ ] Separate workspaces for each organisation
- [ ] Enforce role permissions on the server and APIs
- [ ] Protect and rate-limit the AI endpoint
- [ ] Database with audit logging
- [ ] Save clinical notes to the patient record
- [ ] Connect the preview screens to real data
- [ ] Automated tests and CI

## Credits

The initial UI was generated with [Magic Patterns](https://magicpatterns.com) ([source design](https://www.magicpatterns.com/c/vxj4quycteztcspq2upykw)) and later migrated to Next.js.

The body system drawings in `public/anatomy/` come from Wikimedia Commons and keep their own licences, some of which require credit and share-alike. See [their credits](public/anatomy/CREDITS.md).

No license file is included, so no general permission to reuse the code is granted.
