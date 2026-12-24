var e = {
    manufacturing: {
      kind: `industry`,
      crumb: `Manufacturing`,
      industry: `Manufacturing`,
      eyebrow: `BUBBL FOR MANUFACTURING`,
      h1a: `Track attendance across`,
      h1b: `every factory and shift.`,
      body: `Bubbl helps your teams track attendance, manage factory entry and check attendance before preparing salaries. HR and factory managers can see the records for each shift.`,
      cta2: `See how attendance is used for salaries`,
      whoH: `For factory teams working across shifts and locations.`,
      whoB: `For factories with changing shifts, multiple locations, permanent employees and staff assigned to different sites. HR, factory administrators, IT and salary teams can work from the same attendance records.`,
      aud: [`HR`, `Factory administrators`, `IT`, `Salary teams`],
      howH: `Attendance errors take time to fix.`,
      howB: `Staff check in, change shifts and work overtime. Before calculating salaries, your team needs to check that attendance matches the hours worked.`,
      pains: [
        [
          `Missing check-ins`,
          `HR needs to confirm when someone worked before changing their attendance.`,
        ],
        [
          `Overtime checks`,
          `Recorded overtime needs to match the hours a manager approved.`,
        ],
        [
          `Separate factory records`,
          `Salary teams need to collect attendance from each location.`,
        ],
      ],
      fits: [
        [
          `Record attendance.`,
          `Use staff IDs and the agreed reader setup to record who checked in and where.`,
        ],
        [
          `Check and approve changes.`,
          `Review attendance corrections, leave requests and overtime.`,
        ],
        [
          `Prepare salary details.`,
          `Use checked attendance and approved changes to help calculate salaries.`,
        ],
      ],
      valH: `Spend less time following up on attendance.`,
      vals: [
        [`For HR:`, `Follow clear steps to check and correct attendance.`],
        [`For factory teams:`, `See attendance for each shift and location.`],
        [
          `For salary teams:`,
          `Get checked records of working days, leave and approved overtime.`,
        ],
      ],
      caps: [
        `Attendance`,
        `Shift Schedules`,
        `Overtime`,
        `Entry Permissions`,
        `Attendance Checks for Salaries`,
      ],
      relLabel: `Related pages`,
      rel: [`hr`, `admin`, `finance`],
      faqs: [
        [
          `Can we start with one factory?`,
          `Yes. We can plan a trial for one factory, selected workers and shifts, and the attendance details needed for salaries.`,
        ],
        [
          `Can Bubbl work with our current readers and HR software?`,
          `It depends on the systems you use. We check whether they can connect to Bubbl and what setup is needed before planning the trial.`,
        ],
        [
          `How does Bubbl handle overtime?`,
          `Bubbl includes overtime calculations, requests and records. We set up and test your overtime rules and approval steps before you start using them.`,
        ],
      ],
      closeH: `Try Bubbl at one factory.`,
      closeB: `Choose one factory, its shifts and one salary period. Agree on what you want to improve and check the results.`,
      vis: {
        layout: `flow`,
        title: `A shift record moving from captured attendance to an approved overtime adjustment and payroll preparation.`,
        nodes: [
          {
            k: `CAPTURED`,
            t: `Shift record`,
            s: `Plant A · Shift 2 · In 14:02 · Out 22:31`,
          },
          {
            k: `REVIEWED`,
            t: `Overtime adjustment`,
            s: `Recorded time and approved hours lined up.`,
            chips: [`Overtime request`, `Approved`],
          },
          {
            k: `PAYROLL PREPARED`,
            t: `Reviewed record`,
            s: `Working day and approved overtime ready for payroll preparation.`,
          },
        ],
      },
    },
    logistics: {
      kind: `industry`,
      crumb: `Logistics`,
      industry: `Logistics`,
      eyebrow: `BUBBL FOR LOGISTICS`,
      h1a: `Track attendance across`,
      h1b: `warehouses and field teams.`,
      body: `Bubbl brings attendance from warehouses, delivery centres and field staff into one place. Site managers, HR and salary teams can check the records they need.`,
      cta2: `See how it works across locations`,
      whoH: `For teams working across several locations.`,
      whoB: `For logistics companies with warehouse workers, distribution centres, changing shifts and field staff. Manage attendance across locations with different work schedules.`,
      aud: [
        `Warehouse workers`,
        `Distribution centres`,
        `Field staff`,
        `HR and salary teams`,
      ],
      howH: `Scattered attendance records delay salary preparation.`,
      howB: `Warehouse staff, delivery centre teams and field workers record attendance in different places. Your team needs to collect and check these records before preparing salaries.`,
      pains: [
        [
          `Different check-in methods`,
          `On-site and field staff record attendance in different ways.`,
        ],
        [
          `Changing shifts`,
          `Attendance needs to match each person’s work schedule.`,
        ],
        [
          `Delayed answers`,
          `Missing details hold up attendance checks before salaries are prepared.`,
        ],
      ],
      fits: [
        [
          `Record attendance at work.`,
          `Use on-site attendance and field check-ins that record location, based on the agreed setup.`,
        ],
        [
          `Check attendance in one place.`,
          `Review each person’s attendance by shift and location. Send corrections to the right person for approval.`,
        ],
        [
          `Prepare salary details.`,
          `Use checked attendance, leave and approved changes to help calculate salaries.`,
        ],
      ],
      valH: `See attendance across your locations.`,
      vals: [
        [`For site teams:`, `See who has checked in at each location.`],
        [
          `For HR:`,
          `Find attendance records together instead of collecting them separately.`,
        ],
        [
          `For salary teams:`,
          `Follow the same process to collect and check staff attendance.`,
        ],
      ],
      caps: [
        `On-site Attendance`,
        `Field Check-in`,
        `Shift Schedules`,
        `Attendance Corrections`,
        `Reports`,
      ],
      relLabel: `Related pages`,
      rel: [`hr`, `admin`, `finance`],
      faqs: [
        [
          `Can field staff check in away from a warehouse?`,
          `Yes. Bubbl includes field check-ins that record location. During the trial, agree where staff can use this and how managers will check the records.`,
        ],
        [
          `Does Bubbl track vehicles or deliveries?`,
          `This solution covers staff attendance, entry and salary details. It does not include vehicle tracking, delivery route planning or delivery confirmation.`,
        ],
        [
          `Can we compare attendance across delivery centres?`,
          `Yes. Attendance screens and reports let you review records by location. During setup, agree how locations are organised and who can view each report.`,
        ],
      ],
      closeH: `Try Bubbl at one delivery centre.`,
      closeB: `See how on-site and field attendance records help your team prepare salaries.`,
      vis: {
        layout: `merge`,
        title: `Three location records joining one review queue. No vehicle or route maps.`,
        sources: [
          {
            t: `Warehouse`,
            s: `Shift attendance`,
          },
          {
            t: `Hub handover`,
            s: `Site attendance`,
          },
          {
            t: `Field check-in`,
            s: `Location-based`,
          },
        ],
        queue: {
          k: `ONE REVIEW QUEUE`,
          t: `Three records, one view`,
          s: `Reviewed by person, shift and site. Corrections routed for approval.`,
        },
        done: {
          k: `PAYROLL PREPARED`,
          t: `Finalised attendance`,
          s: `Approved adjustments carried forward.`,
        },
      },
    },
    healthcare: {
      kind: `industry`,
      crumb: `Healthcare`,
      industry: `Healthcare`,
      eyebrow: `BUBBL FOR HEALTHCARE`,
      h1a: `Track staff attendance`,
      h1b: `across every shift.`,
      body: `Bubbl helps hospitals and clinics track staff attendance, manage entry and prepare salary details. HR and administrators can see attendance for each shift and location.`,
      cta2: `See how it works for your staff`,
      whoH: `For hospital and clinic staff teams.`,
      whoB: `For hospitals, clinics and healthcare groups managing medical, administrative and support staff across shifts and locations.`,
      aud: [`Medical staff`, `Administrative staff`, `Support staff`, `HR`],
      howH: `Check staff attendance before preparing salaries.`,
      howB: `Staff change shifts, take leave and cover different duties. HR needs to update and check these details before salaries are calculated.`,
      pains: [
        [
          `Shift changes`,
          `Check actual attendance against the planned work schedule.`,
        ],
        [
          `Corrections and leave`,
          `Send requests to the right manager for approval.`,
        ],
        [
          `Entry permissions`,
          `Update which areas staff can enter when their duties change.`,
        ],
      ],
      fits: [
        [
          `Check staff attendance.`,
          `Review attendance alongside staff shift schedules.`,
        ],
        [
          `Set entry permissions.`,
          `Choose which doors and areas each staff member can use within the agreed setup.`,
        ],
        [
          `Prepare salary details.`,
          `Use checked attendance, leave and approved changes to help calculate salaries.`,
        ],
      ],
      valH: `Give each team the records it needs.`,
      vals: [
        [`For HR:`, `See which attendance records need checking.`],
        [
          `For administrators:`,
          `Manage staff IDs and entry permissions across locations.`,
        ],
        [
          `For salary teams:`,
          `Check the attendance and leave records used to calculate pay.`,
        ],
      ],
      caps: [
        `Shift Schedules`,
        `Attendance`,
        `Leave Approvals`,
        `Entry Permissions`,
        `Salary Preparation Details`,
      ],
      relLabel: `Related pages`,
      rel: [`hr`, `admin`, `it`],
      faqs: [
        [
          `Does Bubbl manage patient records?`,
          `No. This solution manages staff attendance, entry and salary preparation. It does not manage patient records or treatment information.`,
        ],
        [
          `Can different staff have different entry permissions?`,
          `Yes. You can set which connected doors and areas each person can enter. We check your requirements and reader support during setup.`,
        ],
        [
          `Can we test Bubbl with changing shifts?`,
          `Yes. Include your usual shift changes, leave requests and attendance corrections in the trial.`,
        ],
      ],
      closeH: `Try Bubbl at one hospital or clinic.`,
      closeB: `Plan a trial around your staff shifts, entry permissions and salary checks.`,
      vis: {
        layout: `flow`,
        title: `Staff roster to attendance exception to reviewed record. Staff records only, no patient information.`,
        nodes: [
          {
            k: `STAFF ROSTER`,
            t: `Planned shift`,
            s: `Team B · Day shift · Roster entry`,
          },
          {
            k: `ATTENDANCE EXCEPTION`,
            t: `Attendance differs from the roster`,
            s: `Routed to the right reviewer.`,
            chips: [`Shift change`, `Leave approval`],
          },
          {
            k: `REVIEWED RECORD`,
            t: `Ready for payroll inputs`,
            s: `Finalised attendance and leave.`,
          },
        ],
      },
    },
    staffing: {
      kind: `industry`,
      crumb: `Staffing & Facilities`,
      industry: `Staffing & Facilities`,
      eyebrow: `BUBBL FOR STAFFING & FACILITIES`,
      h1a: `Track staff attendance`,
      h1b: `across customer locations.`,
      body: `Bubbl brings attendance records from your customer locations together. HR, administrators and salary teams can check the details before preparing salaries.`,
      cta2: `See how it works across locations`,
      whoH: `For companies with staff working at customer locations.`,
      whoB: `For staffing and facilities companies managing workers, supervisors and office teams across several customer sites.`,
      aud: [`Workers`, `Supervisors`, `Office teams`],
      howH: `Attendance records arrive from different places.`,
      howB: `Each location sends its own records. Supervisors confirm changes, and salary teams wait for the checked details before preparing pay.`,
      pains: [
        [
          `Different formats`,
          `Each location sends attendance records in a different way and at a different time.`,
        ],
        [
          `Staff transfers`,
          `Records need updating when someone moves to another work location.`,
        ],
        [
          `Pending corrections`,
          `Salary teams need attendance changes checked and approved before calculating pay.`,
        ],
      ],
      fits: [
        [
          `Organise locations and staff.`,
          `Set up branches and work locations, and organise the staff assigned to each.`,
        ],
        [
          `Check and approve attendance.`,
          `Review records from each location and send corrections to the right person for approval.`,
        ],
        [
          `Use checked records for salaries.`,
          `Bring final attendance records into salary preparation and reports.`,
        ],
      ],
      valH: `Make attendance checks and salary preparation easier.`,
      vals: [
        [
          `For supervisors:`,
          `Follow clear steps to check and correct attendance.`,
        ],
        [
          `For HR and Admin:`,
          `See attendance across the locations they manage.`,
        ],
        [
          `For salary teams:`,
          `Receive checked records with fewer missing details to follow up on.`,
        ],
      ],
      caps: [
        `Multiple Work Locations`,
        `Attendance`,
        `Field Staff Check-in`,
        `User Permissions`,
        `Reports`,
      ],
      relLabel: `Related pages`,
      rel: [`admin`, `hr`, `finance`],
      faqs: [
        [
          `Can Bubbl cover several customer locations?`,
          `Yes. Bubbl supports multiple work locations. During the trial, we agree who manages the account, which customer records stay separate and who can see them.`,
        ],
        [
          `Will customer managers be able to see our records?`,
          `This depends on the account setup and permissions. We agree which records they can see before giving them access.`,
        ],
        [
          `Can Bubbl calculate customer invoices from attendance?`,
          `This solution covers staff records and salary preparation. We need to confirm separately whether it supports your customer billing rules and agreed rates.`,
        ],
      ],
      closeH: `Try Bubbl at one customer location.`,
      closeB: `Start with one location and the team that checks its attendance. Plan a trial around how they record attendance, approve changes and prepare salary details.`,
      vis: {
        layout: `hub`,
        title: `Site supervisor, HR review and payroll handover around one attendance exception. No client billing.`,
        center: {
          k: `ONE ATTENDANCE EXCEPTION`,
          t: `Missing out-punch`,
          s: `Client site · Deployed team`,
        },
        nodes: [
          {
            k: `SITE SUPERVISOR`,
            t: `Clarifies`,
            s: `Confirms what happened on site.`,
          },
          {
            k: `HR REVIEW`,
            t: `Reviews`,
            s: `Approves or returns the correction.`,
          },
          {
            k: `PAYROLL HANDOVER`,
            t: `Receives`,
            s: `Reviewed input, fewer loose ends.`,
          },
        ],
      },
    },
    education: {
      kind: `industry`,
      crumb: `Educational Institutions`,
      industry: `Educational Institutions`,
      eyebrow: `BUBBL FOR EDUCATIONAL INSTITUTIONS`,
      h1a: `Manage student attendance, staff records`,
      h1b: `and campus entry in one place.`,
      body: `Bubbl helps schools track attendance, manage timetables and keep student and staff details organised. Teachers, administrators and parents can find the information they need.`,
      cta2: `See how it works for your school`,
      whoH: `For school administrators, teachers and parents.`,
      whoB: `For schools managing students, teachers and support staff across classes and campus buildings. Administrators manage records, teachers mark attendance, and parents check their children’s details.`,
      aud: [`Administrators`, `Teachers`, `Support staff`, `Parents`],
      howH: `School records need updating every day.`,
      howB: `Teachers mark attendance, timetables change and absent staff need cover. Schools need to keep these details up to date throughout the day.`,
      pains: [
        [
          `Separate records`,
          `Student and staff details are stored in different places.`,
        ],
        [
          `Schedule changes`,
          `When a teacher is absent, someone needs to arrange a replacement.`,
        ],
        [
          `Parent updates`,
          `Parents need an easy way to check their children’s attendance.`,
        ],
      ],
      fits: [
        [
          `Keep school records together.`,
          `Organise student, teacher and support-staff details by class and section. Link parents to their children’s records.`,
        ],
        [
          `Manage attendance and timetables.`,
          `Mark class attendance, plan timetables and arrange substitute teachers.`,
        ],
        [
          `Show each person the information they need.`,
          `Teachers can view their timetable, parents can check their children’s attendance, and administrators can manage school records. Staff attendance is handled separately for salary preparation.`,
        ],
      ],
      valH: `Spend less time looking for school information.`,
      vals: [
        [
          `For administrators:`,
          `Keep student and staff records organised in one place.`,
        ],
        [
          `For teachers:`,
          `Find class attendance and timetable details easily.`,
        ],
        [
          `For parents:`,
          `Check their children’s details and attendance through their own login.`,
        ],
      ],
      caps: [
        `Student Records`,
        `Class Attendance`,
        `Timetables & Substitute Teachers`,
        `Parent Dashboard`,
        `Campus Entry`,
        `Staff Salary Preparation`,
      ],
      relLabel: `Related pages`,
      rel: [`admin`, `hr`, `it`],
      faqs: [
        [
          `Does Bubbl manage both student and staff records?`,
          `Yes. Student records include class details and attendance. Teacher and support-staff records include employment details and staff attendance. These are kept separate.`,
        ],
        [
          `What can parents see?`,
          `Parents can log in to view their own children’s details and attendance.`,
        ],
        [
          `Can colleges and universities use Bubbl?`,
          `The current school features are built around classes, sections and school routines. Share your institution’s needs so we can check whether Bubbl is suitable before planning a trial.`,
        ],
      ],
      closeH: `Try Bubbl at your school.`,
      closeB: `Start with a trial to see how Bubbl helps you manage student attendance, staff records and campus entry.`,
      vis: {
        layout: `lanes`,
        title: `Two separate lanes. Student attendance never feeds payroll. Fictitious records only.`,
        lanes: [
          {
            label: `Student · class · parent`,
            nodes: [
              {
                t: `Class attendance`,
                s: `Teacher marks the class.`,
              },
              {
                t: `Timetable changes`,
                s: `Substitution coordinated.`,
              },
              {
                t: `Parent view`,
                s: `Own child’s attendance.`,
              },
            ],
          },
          {
            label: `Employee · attendance · payroll`,
            nodes: [
              {
                t: `Staff attendance`,
                s: `Teachers and support staff.`,
              },
              {
                t: `Leave and cover`,
                s: `Reviewed before next class.`,
              },
              {
                t: `Staff payroll`,
                s: `A separate staff workflow.`,
              },
            ],
          },
        ],
      },
    },
    itsaas: {
      kind: `industry`,
      crumb: `IT / SaaS`,
      industry: `IT / SaaS`,
      eyebrow: `BUBBL FOR IT / SAAS`,
      h1a: `Manage staff IDs,`,
      h1b: `office entry and attendance.`,
      body: `Keep employee records organised from joining to leaving. Help HR, Admin and IT manage attendance, office entry and changes to employee details across your offices.`,
      cta2: `See how it works for your office`,
      whoH: `For IT and software companies with office teams.`,
      whoB: `For companies with employees working across offices and shared workspaces. HR, office administrators and IT teams can manage employee records, attendance and permissions.`,
      aud: [`HR`, `Office administrators`, `IT teams`],
      howH: `Several teams need the same employee details.`,
      howB: `HR adds a new employee. Admin arranges office entry. IT sets up permissions. When details change, attendance and salary records need updating too.`,
      pains: [
        [
          `New employees`,
          `Each team needs the same details to complete its setup.`,
        ],
        [
          `Office entry`,
          `Staff IDs and entry permissions need updating when roles change.`,
        ],
        [
          `Employees leaving`,
          `Teams need to update records and remove access when someone leaves.`,
        ],
      ],
      fits: [
        [
          `Link employees to their staff IDs.`,
          `Keep employee details and assigned IDs together.`,
        ],
        [
          `Show attendance and entry records.`,
          `Give each team access to the records it needs.`,
        ],
        [
          `Manage changes when employees move or leave.`,
          `Help the responsible teams update employee details and access across the systems included in the setup.`,
        ],
      ],
      valH: `Make employee updates easier to manage.`,
      vals: [
        [`For HR:`, `See employee attendance and changes to their details.`],
        [`For Admin:`, `Manage staff IDs and office entry permissions.`],
        [
          `For IT:`,
          `Set user permissions and know who manages each system connection.`,
        ],
      ],
      caps: [
        `Employee Records`,
        `Staff ID Cards`,
        `Entry Permissions`,
        `Attendance`,
        `Connections to Existing Systems`,
      ],
      relLabel: `Related pages`,
      rel: [`hr`, `admin`, `it`],
      faqs: [
        [
          `Does Bubbl monitor how productive employees are?`,
          `This solution manages attendance, office entry and employee records. It does not track screens, record typing or give employees productivity scores.`,
        ],
        [
          `Can Bubbl replace our current employee login system?`,
          `Bubbl is intended to work with your existing systems. Your IT team should check how logins will connect, including whether employees can use their existing work login.`,
        ],
        [
          `Can we start at one office?`,
          `Yes. A trial at one office can test staff ID setup, attendance checks and entry permissions before you consider adding more locations.`,
        ],
      ],
      closeH: `Try Bubbl at one office.`,
      closeB: `Bring HR, Admin and IT together to test staff IDs, attendance and office entry in a trial.`,
      vis: {
        layout: `flow`,
        title: `Joining, active credential and exit checklist. Access changes follow the agreed systems and owners.`,
        nodes: [
          {
            k: `JOINING`,
            t: `Employee record and credential`,
            s: `HR adds the person. Admin issues access.`,
          },
          {
            k: `ACTIVE CREDENTIAL`,
            t: `Attendance and access events`,
            s: `Views appropriate to each team.`,
          },
          {
            k: `EXIT CHECKLIST`,
            t: `Access status reviewed`,
            s: `Handover to the agreed systems and owners.`,
            chips: [`HR`, `Admin`, `IT`],
          },
        ],
      },
    },
    hr: {
      kind: `profession`,
      crumb: `HR`,
      role: `HR`,
      eyebrow: `BUBBL FOR HR`,
      h1a: `Check attendance`,
      h1b: `before salaries are calculated.`,
      body: `Review missing check-ins, leave and attendance corrections in one place. Give your salary team checked records with fewer missing details.`,
      cta2: `See how attendance checks work`,
      whoH: `For HR teams managing attendance and salary records.`,
      whoB: `HR leaders and operations teams who check attendance, handle employee corrections and share records with salary teams across shifts and locations.`,
      aud: [`HR leaders`, `Operations teams`],
      howH: `Attendance is recorded. HR still needs to check it.`,
      howB: `A missing check-in needs a manager’s confirmation. A leave request is approved late. An employee asks about a salary deduction. HR needs to check these details before salaries are prepared.`,
      pains: [
        [`Missing details`, ``],
        [`Pending approvals`, ``],
        [`Repeated salary questions`, ``],
      ],
      fits: [
        [
          `Find records that need checking.`,
          `Review missing or unusual attendance entries and employee correction requests.`,
        ],
        [
          `Send requests for approval.`,
          `Let managers review and approve requests from their teams.`,
        ],
        [
          `Share checked attendance.`,
          `Give salary teams the final attendance, leave and unpaid-leave details they need.`,
        ],
      ],
      valH: `Fewer attendance issues when it is time to prepare salaries.`,
      vals: [
        [``, `Clear steps to check and correct attendance.`],
        [``, `An easy way to see which requests are still pending.`],
        [``, `Records that help HR answer employee salary questions.`],
      ],
      caps: [
        `Attendance Review List`,
        `Attendance Corrections`,
        `Leave Approvals`,
        `Attendance Reports`,
        `Salary Preparation Details`,
      ],
      relLabel: `Related industries`,
      rel: [`manufacturing`, `logistics`, `staffing`, `education`],
      faqs: [
        [
          `Can employees request attendance corrections?`,
          `Yes. Employees can request changes to their attendance, and managers can review them.`,
        ],
        [
          `Can managers approve their team’s requests?`,
          `Yes. During setup, you decide which employees report to each manager and which requests they can approve.`,
        ],
        [
          `Does HR still need to review attendance?`,
          `Yes. Bubbl helps organise the checks, but the right person still needs to review and approve changes using your company’s rules.`,
        ],
      ],
      closeH: `Make your next attendance check easier.`,
      closeB: `Start with the missing records and corrections that take your team the most time.`,
      vis: {
        layout: `flow`,
        title: `One correction moving through requested, reviewed and finalised states.`,
        nodes: [
          {
            k: `REQUESTED`,
            t: `Correction requested`,
            s: `An employee submits a regularisation request.`,
          },
          {
            k: `REVIEWED`,
            t: `Manager and HR review`,
            s: `The decision sits with the right owner.`,
            chips: [`Manager`, `HR`],
          },
          {
            k: `FINALISED`,
            t: `Reviewed attendance`,
            s: `Carried into payroll preparation.`,
          },
        ],
      },
    },
    admin: {
      kind: `profession`,
      crumb: `Admin`,
      role: `Admin`,
      eyebrow: `BUBBL FOR ADMIN`,
      h1a: `Manage staff IDs and entry`,
      h1b: `across your locations.`,
      body: `Keep staff IDs and entry permissions organised across the doors and buildings in your setup. Add, update or remove permissions when someone joins, changes roles or leaves.`,
      cta2: `See how staff IDs and entry work`,
      whoH: `For teams managing staff IDs and building entry.`,
      whoB: `Administrators and facilities teams who manage staff IDs, card readers, visitors and entry permissions across offices, factories and campuses.`,
      aud: [`Administrators`, `Facilities teams`],
      howH: `Entry permissions need updating when staff details change.`,
      howB: `A new employee needs an ID. Someone moves to another location. A card gets lost. When an employee leaves, their entry permissions need to be removed.`,
      pains: [
        [`Manual ID setup`, ``],
        [`Separate records at each location`, ``],
        [`Unclear responsibility for permission changes`, ``],
      ],
      fits: [
        [
          `Set up your locations.`,
          `Add the buildings, floors, areas and doors included in your setup.`,
        ],
        [
          `Assign staff IDs and permissions.`,
          `Give people their cards and choose where they can enter.`,
        ],
        [
          `Check entry records and ID status.`,
          `See entry and exit records, check assigned IDs and manage changes when staff leave.`,
        ],
      ],
      valH: `Find staff IDs and entry details easily.`,
      vals: [
        [``, `See which ID is assigned to each person.`],
        [``, `Set entry permissions for connected doors and areas.`],
        [``, `Use entry and exit records to investigate questions.`],
      ],
      caps: [
        `Staff ID Card Management`,
        `Building and Floor Setup`,
        `Entry Permissions`,
        `Device List`,
        `Entry and Exit Records`,
      ],
      relLabel: `Related industries`,
      rel: [`manufacturing`, `healthcare`, `staffing`, `education`, `itsaas`],
      faqs: [
        [
          `Do we need to replace all our card readers?`,
          `That depends on the readers you use. We check which existing devices can work with Bubbl before agreeing on the setup.`,
        ],
        [
          `What happens if someone loses their card?`,
          `Bubbl includes tools to remove a card’s link to an employee and assign a replacement. During setup, we agree how lost cards are handled and how changes reach connected devices.`,
        ],
        [
          `Can people have different permissions for different areas?`,
          `Yes. You can set which connected doors and areas each person can enter, based on the agreed device setup.`,
        ],
      ],
      closeH: `Try Bubbl at one location.`,
      closeB: `Start with your staff, card readers and doors. Plan how IDs and entry permissions will be managed.`,
      closeT: `Try Bubbl`,
      closeA: `at one location.`,
      closeS: `Include your *facilities team* and the people who manage your *card readers*.`,
      vis: {
        layout: `flow`,
        title: `A credential assigned to a person, allowed areas highlighted, then a status change. Subject to the agreed device setup.`,
        nodes: [
          {
            k: `ASSIGNED`,
            t: `Credential assigned to a person`,
            s: `[Employee] · [Site]`,
          },
          {
            k: `ALLOWED AREAS`,
            t: `Access levels for configured doors`,
            s: `Only the areas included in the deployment.`,
            chips: [`Entrance`, `Floor 2`, `Store`],
          },
          {
            k: `STATUS CHANGE`,
            t: `Credential status updated`,
            s: `Reviewed in the access logs.`,
          },
        ],
      },
    },
    it: {
      kind: `profession`,
      crumb: `IT`,
      role: `IT`,
      eyebrow: `BUBBL FOR IT`,
      h1a: `Connect your systems`,
      h1b: `and control who can use them.`,
      body: `See how Bubbl connects staff IDs, employee records and building systems. Decide what information is shared, who can use it and what needs testing before you start.`,
      cta2: `See how the systems connect`,
      whoH: `For IT teams checking systems, data and permissions.`,
      whoB: `IT and security teams who check employee logins, user permissions, supported readers and how information moves between systems. They also decide who manages each connection.`,
      aud: [`IT teams`, `Security teams`],
      howH: `Every new system needs checking.`,
      howB: `What information is shared? Where is it stored? Who can change it? What happens if a connection fails or an employee leaves?`,
      pains: [
        [`Unclear information sharing`, ``],
        [`Users having more permissions than they need`, ``],
        [`Unclear responsibility when something goes wrong`, ``],
      ],
      fits: [
        [
          `See what information is shared.`,
          `Identify which systems, reader records and employee details are included in the setup.`,
        ],
        [
          `Choose who can see and change information.`,
          `Set permissions for administrators, managers and employees.`,
        ],
        [
          `Test how the systems work together.`,
          `During the trial, check the connections, what happens when they fail and how employee changes are handled.`,
        ],
      ],
      valH: `Check the setup before using it across more locations.`,
      vals: [
        [
          ``,
          `Understand what each system does and which information it shares.`,
        ],
        [``, `Give users the permissions they need.`],
        [
          ``,
          `Agree on the checks that must pass before adding more locations.`,
        ],
      ],
      caps: [
        `User Roles & Permissions`,
        `Connections to Existing Systems`,
        `Device List`,
        `Entry and Exit Records`,
        `Separate Data for Each Organisation`,
      ],
      relLabel: `Related industries`,
      rel: [`itsaas`, `healthcare`, `manufacturing`, `education`],
      faqs: [
        [
          `Does Bubbl need fingerprints or face scans?`,
          `Bubbl’s staff ID process is designed to work without them. If your existing devices use fingerprints or face scans, your IT team should check what information those devices share with Bubbl.`,
        ],
        [
          `Which HR and employee login systems can connect to Bubbl?`,
          `Ask for the current list of supported systems. Before planning a trial, confirm that your HR software can connect and whether employees can use their existing work login.`,
        ],
        [
          `What security information can we review?`,
          `Ask for the available documents explaining how the system works, how it handles data and how permissions are managed. Agree which activity records are needed, where information is stored and how long it is kept.`,
        ],
      ],
      closeH: `Check the setup. Then test it with your team.`,
      closeB: `Tell us which systems you use, who needs permission and what your IT team needs to check during the trial.`,
      closeT: `Check the setup.`,
      closeA: `Then test it with your team.`,
      closeS: `Include your *security team* and the people who own each *system*.`,
      vis: {
        layout: `hub`,
        title: `Named system boundaries and data arrows. Generic “HRMS” until named connector availability is confirmed.`,
        center: {
          k: `BUBBL`,
          t: `Credential and workforce records`,
          s: `Boundary reviewed with IT`,
        },
        nodes: [
          {
            k: `READERS → BUBBL`,
            t: `Reader events in`,
            s: `Existing devices, compatibility checked.`,
          },
          {
            k: `BUBBL → HRMS`,
            t: `Workforce records out`,
            s: `Generic HRMS until confirmed.`,
          },
          {
            k: `ROLES`,
            t: `Permissions`,
            s: `Admins, managers and users separated.`,
          },
        ],
      },
    },
    finance: {
      kind: `profession`,
      crumb: `Finance`,
      role: `Finance`,
      eyebrow: `BUBBL FOR FINANCE`,
      h1a: `Check the attendance behind`,
      h1b: `each salary calculation.`,
      body: `See which attendance records are approved and which still need checking. Use your own figures to measure whether Bubbl helps reduce errors, time or costs.`,
      cta2: `See how salary checks work`,
      whoH: `For teams checking salaries and costs.`,
      whoB: `Finance leaders and salary teams who review attendance details, approve salary changes and decide whether a new system is worth the cost.`,
      aud: [`Finance leaders`, `Salary teams`],
      howH: `Salaries are due. Some records still need checking.`,
      howB: `Attendance, leave and overtime affect salary calculations. Finance needs to know which details are approved and which still need a check.`,
      pains: [
        [`Pending salary changes`, ``],
        [`Last-minute corrections`, ``],
        [`Savings claims without figures to compare`, ``],
      ],
      fits: [
        [
          `Check the records behind the calculation.`,
          `Review attendance, leave and approved changes before preparing salaries.`,
        ],
        [
          `Resolve missing or incorrect details.`,
          `Work with HR to check problem records before salaries are finalised.`,
        ],
        [
          `Measure the results.`,
          `Compare time spent checking records, corrections made and confirmed salary errors before and during the trial.`,
        ],
      ],
      valH: `Prepare salaries with checked records and measurable results.`,
      vals: [
        [``, `Understand why salary amounts have changed.`],
        [``, `Receive checked attendance details from HR.`],
        [``, `Compare the trial’s results with its costs.`],
      ],
      caps: [
        `Attendance Details for Salary Calculations`,
        `Unpaid Leave Checks`,
        `Salary Reports`,
        `Attendance Error Checks`,
      ],
      relLabel: `Related industries`,
      rel: [`manufacturing`, `logistics`, `staffing`, `healthcare`],
      faqs: [
        [
          `Does Bubbl guarantee a fixed saving on salaries?`,
          `No. The value depends on your current process and the errors the trial finds and helps resolve.`,
        ],
        [
          `How do we check whether Bubbl is worth the cost?`,
          `Record how much time you spend checking attendance, how many corrections are needed, any confirmed salary errors and the cost of using Bubbl. Compare these figures before and during the trial over similar salary periods.`,
        ],
        [
          `Does saving time always mean saving money?`,
          `No. Saving time frees your team to do other work. Count it as money saved only when it leads to a real reduction in costs. Keep this separate from money saved by correcting salary errors.`,
        ],
      ],
      closeH: `See the results in your own numbers.`,
      closeB: `Start at one location. Record how things work today, then compare the trial results before deciding whether to use Bubbl elsewhere.`,
      closeT: `See the results`,
      closeA: `in your own numbers.`,
      closeS: `Include your *HR team*, who check the attendance records first.`,
      vis: {
        layout: `compare`,
        title: `Baseline and pilot comparison with observed, estimated and unverified labels.`,
        rows: [
          {
            label: `Review time`,
            base: `[Baseline]`,
            pilot: `[Pilot]`,
            tag: `Observed`,
          },
          {
            label: `Corrections`,
            base: `[Baseline]`,
            pilot: `[Pilot]`,
            tag: `Estimated`,
          },
          {
            label: `Discrepancies`,
            base: `[Baseline]`,
            pilot: `[Pilot]`,
            tag: `Unverified`,
          },
        ],
      },
    },
  },
  t = [
    `manufacturing`,
    `logistics`,
    `healthcare`,
    `staffing`,
    `education`,
    `itsaas`,
  ],
  n = [`hr`, `admin`, `it`, `finance`],
  r = {
    manufacturing: `For factories and shift workers`,
    logistics: `For warehouses, delivery centres and field staff`,
    healthcare: `For hospitals, clinics and support teams`,
    staffing: `For staff working at customer locations`,
    education: `For schools, teachers and support staff`,
    itsaas: `For IT and software companies`,
    hr: `Check attendance and resolve salary questions.`,
    admin: `Manage staff IDs and building entry.`,
    it: `Connect your systems and manage permissions.`,
    finance: `Check the attendance used to calculate salaries.`,
  },
  i = {
    hr: [
      `Check missing or incorrect attendance before salaries are calculated.`,
      `Bubbl for HR`,
    ],
    admin: [
      `Manage staff IDs and decide who can enter each building or area.`,
      `Bubbl for Admin`,
    ],
    it: [
      `See how Bubbl connects to your systems and controls who can view or change information.`,
      `Bubbl for IT`,
    ],
    finance: [
      `Check the attendance used for salaries and measure whether Bubbl saves time or money.`,
      `Bubbl for Finance`,
    ],
  },
  a = [
    `Manufacturing`,
    `Logistics`,
    `Healthcare`,
    `Staffing & Facilities`,
    `Educational Institutions`,
    `IT / SaaS`,
    `Other`,
  ],
  o = [`HR`, `Admin`, `IT`, `Finance`, `Other`],
  s = [`Under 200`, `200–500`, `501–800`, `801–2,000`, `Above 2,000`],
  c = [`1`, `2–5`, `6–20`, `21+`],
  l = [
    `ID card`,
    `Fingerprint or face scan`,
    `Mobile`,
    `Manual`,
    `More than one method`,
  ],
  u = [
    `Attendance corrections`,
    `Salary questions or disputes`,
    `Entry permission changes`,
    `Opening a new location`,
    `School attendance`,
    `Other`,
  ],
  d = {
    manufacturing: {
      layout: `split`,
      hero: `dark`,
      who: `statement`,
      how: `pinned`,
      val: `big`,
      faq: `acc`,
      iris: `coral`,
      stage: `plant`,
    },
    logistics: {
      layout: `center`,
      hero: `dark`,
      who: `split`,
      how: `converge`,
      val: `tiles`,
      faq: `tabs`,
      iris: `white`,
      stage: `logistics`,
    },
    healthcare: {
      layout: `split`,
      hero: `light`,
      who: `split`,
      how: `stack`,
      val: `big`,
      faq: `acc`,
      iris: `lime`,
      stage: `healthcare`,
    },
    staffing: {
      layout: `flip`,
      hero: `dark`,
      who: `statement`,
      how: `rows`,
      val: `tiles`,
      faq: `tabs`,
      iris: `lilac`,
      stage: `staffing`,
    },
    education: {
      layout: `center`,
      hero: `light`,
      who: `statement`,
      how: `converge`,
      val: `tiles`,
      faq: `acc`,
      iris: `coral`,
      stage: `education`,
    },
    itsaas: {
      layout: `split`,
      hero: `dark`,
      who: `split`,
      how: `pinned`,
      val: `big`,
      faq: `tabs`,
      iris: `lime`,
      stage: `itsaas`,
    },
    hr: {
      layout: `split`,
      hero: `dark`,
      who: `split`,
      how: `stack`,
      val: `tiles`,
      faq: `acc`,
      iris: `coral`,
      stage: `hr`,
    },
    admin: {
      layout: `flip`,
      hero: `light`,
      who: `statement`,
      how: `rows`,
      val: `big`,
      faq: `tabs`,
      iris: `lilac`,
      stage: `admin`,
    },
    it: {
      layout: `center`,
      hero: `dark`,
      who: `statement`,
      how: `converge`,
      val: `tiles`,
      faq: `acc`,
      iris: `white`,
      stage: `it`,
    },
    finance: {
      layout: `flip`,
      hero: `dark`,
      who: `split`,
      how: `pinned`,
      val: `big`,
      faq: `tabs`,
      iris: `lime`,
      stage: `finance`,
    },
  },
  f = {
    logistics: {
      tag: `Interactive · multi-site view`,
      note: ``,
      cls: `plain`,
    },
    healthcare: {
      tag: `Interactive · 24-hour roster`,
      note: ``,
      cls: `plain`,
    },
    staffing: {
      tag: `Interactive · client sites`,
      note: ``,
      cls: `plain`,
    },
    education: {
      tag: `Interactive · the school day`,
      note: ``,
      cls: `plain`,
    },
    itsaas: {
      tag: `Interactive · credential lifecycle`,
      note: ``,
      cls: `plain`,
    },
    hr: {
      tag: `Interactive · exception desk`,
      note: ``,
      cls: `plain`,
    },
    admin: {
      tag: `Interactive · access floor plan`,
      note: ``,
      cls: `plain`,
    },
    it: {
      tag: `Interactive · integration boundary`,
      note: ``,
      cls: `plain`,
    },
    finance: {
      tag: `Interactive · baseline vs pilot`,
      note: ``,
      cls: `plain`,
    },
    plant: {
      tag: `Live · one shift, one record`,
      note: `Hover the plant to explore. Illustrative scene.`,
      cls: `plain`,
    },
    dial: {
      tag: `Interactive · shift view`,
      note: `Select a shift. Illustrative layout only.`,
    },
    net: {
      tag: `Interactive · multi-site view`,
      note: `Hover a location to follow its records into one queue.`,
    },
    roster: {
      tag: `Interactive · roster review`,
      note: `Select a flagged cell to mark it reviewed. Illustrative, no staff data.`,
    },
    fan: {
      tag: `Interactive · client sites`,
      note: `Select a site card to bring it forward.`,
    },
    lanes: {
      tag: `Hover · two kinds of staff`,
      note: `Hover a lane to slow it down. Illustrative layout only.`,
    },
    ring: {
      tag: `Interactive · credential lifecycle`,
      note: ``,
    },
    inbox: {
      tag: `Interactive · exception inbox`,
      note: `Illustrative records. Nothing here is customer data.`,
    },
    floor: {
      tag: `Interactive · access map`,
      note: ``,
    },
    boundary: {
      tag: `Interactive · integration boundary`,
      note: `Setup depends on your readers and HRMS.`,
    },
    compare: {
      tag: `Drag · baseline vs pilot`,
      note: `Illustrative layout only. Placeholders, never customer results.`,
    },
  },
  p = {
    logistics: [
      [`Capture`, 0],
      [`Converge`, 4.3],
      [`Ready`, 8.8],
    ],
    healthcare: [
      [`Begin`, 0],
      [`Handover`, 2.4],
      [`Complete`, 10.6],
    ],
    staffing: [
      [`Deploy`, 0],
      [`Sites`, 3.8],
      [`Ledger`, 8],
    ],
    education: [
      [`Bell`, 0],
      [`Periods`, 3.8],
      [`Complete`, 10.6],
    ],
    itsaas: [
      [`Joining`, 0],
      [`Active`, 3.9],
      [`Exit`, 11.4],
    ],
    hr: [
      [`Arrive`, 0],
      [`Review`, 4.4],
      [`Clear`, 11.4],
    ],
    admin: [
      [`Gate`, 0],
      [`By role`, 4.2],
      [`Withdraw`, 10.2],
    ],
    it: [
      [`Connect`, 0],
      [`Control`, 4],
      [`Record`, 10.6],
    ],
    finance: [
      [`Baseline`, 0],
      [`Pilot`, 3.1],
      [`Compare`, 8.4],
    ],
  },
  m = [
    `logistics`,
    `healthcare`,
    `staffing`,
    `education`,
    `itsaas`,
    `hr`,
    `admin`,
    `it`,
    `finance`,
  ],
  h = (() => {
    let e = Array(21).fill(0);
    return (
      [2, 8, 10, 16].forEach((t) => {
        e[t] = 1;
      }),
      e
    );
  })(),
  g = {
    home: `/`,
    overview: `/solutions`,
    pilot: `/contact`,
    resources: `/resources`,
    product: `/`,
    company: `/company`,
    manufacturing: `/industries/manufacturing`,
    logistics: `/industries/logistics`,
    healthcare: `/industries/healthcare`,
    staffing: `/industries/staffing-facilities`,
    education: `/industries/education`,
    itsaas: `/industries/it-saas`,
    hr: `/solutions/hr`,
    admin: `/solutions/admin`,
    it: `/solutions/it`,
    finance: `/solutions/finance`,
  },
  _ = {
    overview: `Attendance & Entry Solutions by Industry — Bubbl`,
    manufacturing: `Factory Attendance & Entry Management — Bubbl`,
    education: `School Attendance & Staff Records — Bubbl`,
    logistics: `Attendance for Logistics Teams — Bubbl`,
    healthcare: `Hospital Staff Attendance & Entry — Bubbl`,
    staffing: `Staff Attendance Across Customer Sites — Bubbl`,
    itsaas: `Staff IDs & Office Attendance — Bubbl`,
    hr: `Attendance Checks & Corrections for HR — Bubbl`,
    admin: `Staff IDs & Building Entry for Admin — Bubbl`,
    it: `System Connections & User Permissions — Bubbl`,
    finance: `Attendance & Salary Checks for Finance — Bubbl`,
    pilot: `Book a Trial — Bubbl`,
  },
  v = {
    overview: `See how Bubbl helps different industries and teams manage attendance, staff IDs, building entry and records used to prepare salaries.`,
    admin: `Manage staff IDs and entry permissions across your locations. Check entry and exit records and update permissions with Bubbl.`,
    it: `See how Bubbl connects to your systems. Review information sharing, user permissions and the checks needed before you start.`,
    finance: `Check the attendance behind salary calculations. Compare time, errors and costs before and during a Bubbl trial.`,
  };
export {
  s as _,
  r as a,
  u as c,
  n as d,
  i as f,
  c as g,
  m as h,
  a as i,
  e as l,
  h as m,
  v as n,
  d as o,
  o as p,
  t as r,
  l as s,
  p as t,
  g as u,
  f as v,
  _ as y,
};
