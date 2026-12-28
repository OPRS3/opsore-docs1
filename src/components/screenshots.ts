// Screenshots of Opsore with numbered highlights, used by AnnotatedScreenshot.astro.
// `box` is [left, top, width, height] in pixels of the image file. When you replace an image,
// check its boxes too.
import type { ImageMetadata } from 'astro';
import adminCenter from '../assets/screenshots/admin-center.png';
import incidents from '../assets/screenshots/incidents.png';
import itOperations from '../assets/screenshots/it-operations.png';
import overview from '../assets/screenshots/overview.png';
import portal from '../assets/screenshots/portal.png';
import slaBySite from '../assets/screenshots/sla-by-site.png';
import slaDashboard from '../assets/screenshots/sla-dashboard.png';
import slaOlaAnalytics from '../assets/screenshots/sla-ola-analytics.png';
import slaOlaSettings from '../assets/screenshots/sla-ola-settings.png';
import ticket from '../assets/screenshots/ticket.png';
import businessRule from '../assets/screenshots/business-rule.png';
import workflowList from '../assets/screenshots/workflow-list.png';
import incidentWorkflow from '../assets/screenshots/incident-workflow.png';
import problemWorkflow from '../assets/screenshots/problem-workflow.png';
import changeWorkflow from '../assets/screenshots/change-workflow.png';
import statusWorkflows from '../assets/screenshots/status-workflows.png';
import closureRules from '../assets/screenshots/closure-rules.png';
import recurringForm from '../assets/screenshots/recurring-form.png';
import delegation from '../assets/screenshots/delegation.png';
import scheduledTasks from '../assets/screenshots/scheduled-tasks.png';
import conflictDetection from '../assets/screenshots/conflict-detection.png';
import permissionProfiles from '../assets/screenshots/permission-profiles.png';
import permissionMatrix from '../assets/screenshots/permission-matrix.png';
import assignmentGroups from '../assets/screenshots/assignment-groups.png';
import incidentTemplate from '../assets/screenshots/incident-template.png';
import taskTemplate from '../assets/screenshots/task-template.png';
import formRule from '../assets/screenshots/form-rule.png';
import priorityMatrix from '../assets/screenshots/priority-matrix.png';
import notificationRules from '../assets/screenshots/notification-rules.png';
import serviceCategory from '../assets/screenshots/service-category.png';
import modules from '../assets/screenshots/modules.png';
import dataRetention from '../assets/screenshots/data-retention.png';
import channels from '../assets/screenshots/channels.png';

export interface Screenshot {
	image: ImageMetadata;
	alt: string;
	marks: {
		box: [number, number, number, number];
		title: string;
		text: string;
		/** Where the number sits. Default: left of low boxes, on the corner of tall ones. */
		number?: 'left' | 'top' | 'right' | 'corner';
	}[];
}

export const screenshots = {
	overview: {
		image: overview,
		alt: 'The Opsore Home dashboard with ticket counts, an SLA insight, a ticket volume chart and the inbox.',
		marks: [
			{ box: [1368, 7, 110, 28], title: 'Sites and groups', text: 'Limit every number on the page to one site or group.' },
			{ box: [13, 52, 1540, 40], title: 'Alert bar', text: 'Critical and high priority incidents that need attention now.' },
			{ box: [13, 108, 1540, 119], title: 'Key numbers', text: 'Open tickets, critical tickets, resolution rate and average resolution time.' },
			{ box: [13, 245, 1021, 112], title: 'SLA insight', text: 'How many active tickets are inside their SLA, near breach or breached.' },
			{ box: [13, 374, 430, 25], title: 'Dashboard tabs', text: 'Switch to Operations, Scheduler, Tech Availability, Analytics or Governance.' },
			{ box: [13, 416, 1021, 280], title: 'Ticket volume', text: 'Incoming and resolved tickets per day.' },
			{ box: [1050, 416, 503, 280], title: 'Inbox', text: 'The latest activity across all queues.' },
		],
	},
	incidents: {
		image: incidents,
		alt: 'The Incidents list with type tabs, status tabs, filters and an SLA Compliance column.',
		marks: [
			{ box: [1450, 14, 103, 27], number: 'right', title: 'New Incident', text: 'Create a new ticket.' },
			{ box: [13, 59, 285, 25], title: 'Type tabs', text: 'Show incidents, service requests or both.' },
			{ box: [13, 101, 735, 24], title: 'Status tabs', text: 'Jump to open, unassigned or escalated tickets. Each tab shows its count.' },
			{ box: [1138, 154, 403, 28], title: 'Filters', text: 'Narrow the list by owner, type, priority and more.' },
			{ box: [1238, 196, 90, 487], number: 'top', title: 'SLA Compliance', text: 'Blue is time left, red is how late the ticket is, and a green tick means the target was met.' },
			{ box: [1395, 14, 50, 27], number: 'top', title: 'Configure columns', text: 'Choose which columns the list shows.' },
		],
	},
	ticket: {
		image: ticket,
		alt: 'A ticket detail page with status, priority, assignment and an SLA block that is at risk.',
		marks: [
			{ box: [347, 14, 290, 20], title: 'Ticket state', text: 'Type, status, priority and the SLA time left, always visible at the top.' },
			{ box: [1338, 13, 160, 22], title: 'Quick actions', text: 'Take the ticket yourself and start work.' },
			{ box: [845, 170, 700, 84], title: 'Priority, urgency and impact', text: 'Set urgency and impact. Priority follows from them and decides the SLA.' },
			{ box: [796, 259, 749, 62], title: 'Assignment', text: 'The group and the person responsible for the ticket.' },
			{ box: [791, 327, 752, 71], title: 'SLA block', text: 'Response and resolution targets, with the share of time already used. “Over” marks a missed target.' },
			{ box: [789, 401, 174, 14], number: 'right', title: 'Business hours', text: 'The calendar and timezone the SLA timer runs on.' },
			{ box: [451, 433, 36, 21], number: 'top', title: 'SLA tab', text: 'Full SLA detail for this ticket.' },
			{ box: [23, 613, 90, 21], number: 'top', title: 'Internal note', text: 'Turn this on to write to the support team only.' },
		],
	},
	portal: {
		image: portal,
		alt: 'The Self-Service Portal home page with search, ticket counts and four shortcut cards.',
		marks: [
			{ box: [249, 115, 460, 32], title: 'Search', text: 'Look for an article, or describe your issue.' },
			{ box: [938, 61, 591, 53], title: 'Your numbers', text: 'Your open tickets, and those that need attention.' },
			{ box: [13, 227, 379, 38], title: 'Report an Issue', text: 'Something is broken or not working.' },
			{ box: [400, 227, 379, 38], title: 'Request a Service', text: 'You need access, software or equipment.' },
			{ box: [787, 227, 379, 38], title: 'Browse Knowledge Base', text: 'Find the answer yourself.' },
			{ box: [1174, 227, 379, 38], title: 'My Tickets', text: 'Follow your requests and reply to them.' },
			{ box: [1099, 346, 454, 230], title: 'My recent requests', text: 'Your latest tickets with their status and priority.' },
		],
	},
	adminCenter: {
		image: adminCenter,
		alt: 'The Admin Center with a search box, two status cards and the settings groups.',
		marks: [
			{ box: [587, 18, 395, 30], title: 'Search in Setup', text: 'Type the name of a setting to go straight to it.' },
			{ box: [1316, 13, 147, 37], title: 'Health & Governance', text: 'How ready your setup is, as a percentage.' },
			{ box: [1468, 13, 88, 37], number: 'right', title: 'Modules', text: 'How many modules are switched on.' },
			{ box: [75, 188, 67, 18], number: 'right', title: 'Guided Setup', text: 'The step-by-step setup. Start here on a new system.' },
			{ box: [405, 78, 367, 108], title: 'Users & Permissions', text: 'People, groups, permissions and sign-in security.' },
			{ box: [872, 311, 56, 18], number: 'top', title: 'SLA & OLA', text: 'Response and resolution targets, inside Automation.' },
		],
	},
	slaOlaSettings: {
		image: slaOlaSettings,
		alt: 'The SLA & OLA Management page listing the Critical, High and Medium SLA policies.',
		marks: [
			{ box: [23, 177, 173, 22], title: 'Policy and priority', text: 'The policy’s position in the list, its name and the priority it covers.' },
			{ box: [23, 211, 180, 18], number: 'right', title: 'Targets', text: 'Response is the time to the first reply. Resolution is the time to the full fix.' },
			{ box: [25, 236, 1512, 45], title: 'Applies when', text: 'The conditions a ticket must match, and the business hours used.' },
			{ box: [1336, 180, 50, 25], number: 'top', title: 'Order', text: 'Move a policy up or down. The first match wins.' },
			{ box: [1392, 179, 86, 26], number: 'top', title: 'Add Level', text: 'Add an escalation that runs before or at the deadline.' },
			{ box: [11, 99, 405, 27], title: 'Mail escalations', text: 'Stops escalation emails only. The levels still run.' },
			{ box: [1424, 98, 127, 31], title: 'Add SLA Policy', text: 'Create a new policy.' },
			{ box: [1426, 6, 125, 25], title: 'Clear policy cache', text: 'Use this if new tickets still get an old policy.' },
		],
	},
	slaDashboard: {
		image: slaDashboard,
		alt: 'The SLA Dashboard with five number cards, two charts and the active ticket table.',
		marks: [
			{ box: [13, 61, 299, 72], title: 'Compliance Rate', text: 'The share of tickets with an SLA that are within target.' },
			{ box: [323, 61, 608, 72], title: 'Breached and Currently late', text: 'Breaches in the last 30 days, and tickets past their target right now.' },
			{ box: [943, 61, 299, 72], title: 'At Risk', text: 'Tickets close to breaching. Work on these first.' },
			{ box: [13, 151, 764, 216], title: '30-Day Compliance Trend', text: 'Targets met and breached, day by day.' },
			{ box: [788, 151, 764, 216], title: 'Breaches by Priority', text: 'Which priorities miss their targets most.' },
			{ box: [885, 474, 90, 100], number: 'top', title: 'SLA Policy', text: 'The policy applied to each ticket.' },
			{ box: [1266, 474, 114, 100], number: 'top', title: 'Time Remaining', text: 'Time left, or how long ago the ticket breached.' },
			{ box: [1338, 10, 215, 29], title: 'Scope and reports', text: 'Limit the page to a site or group, or open more reports.' },
		],
	},
	slaOlaAnalytics: {
		image: slaOlaAnalytics,
		alt: 'The SLA & OLA analytics dashboard with six number cards, a weekly trend line and a chart by priority.',
		marks: [
			{ box: [13, 11, 245, 123], title: '% SLA met', text: 'The share of all SLA targets that were met.' },
			{ box: [274, 11, 244, 123], title: '% OLA met', text: 'The same for agreements between internal teams. It shows “No data” when there are no OLA results to count.' },
			{ box: [533, 11, 505, 123], title: 'Targets and Breaches', text: 'How many targets were measured, and how many were missed.' },
			{ box: [1053, 11, 245, 123], title: 'Avg breach (min)', text: 'How late missed targets were on average, in minutes.' },
			{ box: [1313, 11, 245, 123], title: '% SLA met (resolution)', text: 'Resolution targets only, without response targets.' },
			{ box: [13, 150, 1025, 337], title: '% met per week', text: 'Whether the team is improving or slipping.' },
			{ box: [1053, 150, 505, 337], title: '% SLA met by priority', text: 'Compare low, medium, high and critical tickets.' },
		],
	},
	slaBySite: {
		image: slaBySite,
		alt: 'A table of SLA results for each site: targets, breaches, percentage met and average breach.',
		marks: [
			{ box: [28, 72, 290, 225], number: 'top', title: 'Site', text: 'One row for each site.' },
			{ box: [322, 72, 496, 225], number: 'top', title: 'Targets and Breaches', text: 'Targets measured and missed. Longer bars mean higher numbers.' },
			{ box: [821, 72, 294, 225], number: 'top', title: '% SLA met', text: 'Compare sites with each other.' },
			{ box: [1118, 72, 410, 225], number: 'top', title: 'Avg breach (min)', text: 'How late the missed targets were. “N/A” means nothing was missed.' },
		],
	},
	itOperations: {
		image: itOperations,
		alt: 'The IT Operations analytics dashboard with six number cards and charts for assets, problems and tickets.',
		marks: [
			{ box: [13, 11, 245, 130], title: 'Backlog', text: 'Tickets still waiting to be finished.' },
			{ box: [274, 11, 244, 130], title: 'MTTR (h)', text: 'Mean time to resolve a ticket, in hours.' },
			{ box: [533, 11, 245, 130], title: '% SLA met (resolution)', text: 'The share of resolution targets that were met.' },
			{ box: [1053, 11, 245, 130], title: 'Change success %', text: 'The share of changes that succeeded.' },
			{ box: [1313, 11, 245, 130], title: 'Warranty expiring', text: 'Assets whose warranty ends in the next 90 days.' },
			{ box: [13, 157, 505, 383], title: 'Asset mix by type', text: 'What you own. Bigger blocks mean more assets.' },
			{ box: [533, 157, 505, 383], title: 'Problems by stage', text: 'Where each problem is, from open to closed.' },
			{ box: [1053, 157, 505, 383], title: 'Tickets by status and priority', text: 'The inner ring is status and the outer ring is priority.' },
		],
	},
	businessRule: {
		image: businessRule,
		alt: 'The form for a new business rule, with trigger, options, conditions and actions.',
		marks: [
			{ box: [32, 8, 735, 31], title: 'Applies to', text: 'The kind of record the rule watches, such as tickets.' },
			{ box: [776, 8, 363, 31], title: 'Priority', text: 'The running order. Lower numbers run first.' },
			{ box: [42, 82, 910, 48], title: 'Trigger', text: 'The event that starts the rule. You can tick more than one.' },
			{ box: [42, 138, 1460, 72], number: 'right', title: 'Hours and sites', text: 'Limit the rule to working hours or to certain sites.' },
			{ box: [32, 328, 1480, 42], title: 'Stop processing', text: 'When this rule matches, no later rule runs.' },
			{ box: [32, 431, 1480, 125], title: 'Conditions', text: 'What must be true. With no conditions, the rule matches every record.' },
			{ box: [32, 571, 1480, 123], title: 'Actions', text: 'What the rule does. With no actions, it matches but does nothing.' },
		],
	},
	workflowList: {
		image: workflowList,
		alt: 'The Workflows page for changes, listing the Emergency and General change workflows.',
		marks: [
			{ box: [138, 12, 135, 31], number: 'right', title: 'Record type', text: 'Switch between service request, incident, problem and change.' },
			{ box: [1274, 12, 149, 31], number: 'top', title: 'New from template', text: 'Start from a ready-made workflow.' },
			{ box: [1428, 12, 127, 31], number: 'top', title: 'New Workflow', text: 'Start with an empty canvas.' },
			{ box: [1168, 12, 101, 31], number: 'top', title: 'Approval library', text: 'Approval steps you can reuse.' },
			{ box: [908, 12, 102, 31], number: 'top', title: 'Workflow runs', text: 'See which workflow ran on which record.' },
			{ box: [636, 180, 262, 75], number: 'corner', title: 'Status', text: 'The published version, and whether it is the default.' },
			{ box: [1428, 178, 40, 78], number: 'top', title: 'Active', text: 'Switch a workflow on or off.' },
		],
	},
	incidentWorkflow: {
		image: incidentWorkflow,
		alt: 'The incident workflow templates, with the Standard Incident Lifecycle diagram open.',
		marks: [
			{ box: [16, 53, 204, 339], title: 'Templates', text: 'Ready-made incident workflows. Pick one to see its diagram.' },
			{ box: [502, 134, 74, 22], title: 'Open', text: 'The ticket starts here.' },
			{ box: [502, 186, 74, 70], number: 'right', title: 'Decision', text: 'The workflow checks the ticket’s category.' },
			{ box: [332, 239, 402, 23], number: 'left', title: 'Assign the team', text: 'Each category goes to its own team.' },
			{ box: [502, 292, 74, 22], title: 'In Progress', text: 'The team works on the ticket.' },
			{ box: [236, 335, 330, 102], number: 'right', title: 'Prerequisites', text: 'Categories and groups the template needs. “To set up” means you must create them.' },
			{ box: [648, 448, 88, 26], number: 'top', title: 'Import as draft', text: 'Adds the workflow without making it live.' },
		],
	},
	problemWorkflow: {
		image: problemWorkflow,
		alt: 'The problem workflow templates, with Reactive Problem from Recurring Incidents open.',
		marks: [
			{ box: [19, 63, 249, 415], title: 'Templates', text: 'Ready-made problem workflows.' },
			{ box: [288, 64, 612, 80], number: 'top', title: 'What it does', text: 'A plain description of the whole flow.' },
			{ box: [288, 153, 612, 272], number: 'corner', title: 'Diagram', text: 'The steps from start to end. Scroll on it to zoom in.' },
			{ box: [288, 433, 190, 32], number: 'right', title: 'Prerequisites', text: 'What you must create first. This one needs nothing.' },
			{ box: [793, 492, 107, 32], number: 'top', title: 'Import as draft', text: 'Adds the workflow without making it live.' },
		],
	},
	changeWorkflow: {
		image: changeWorkflow,
		alt: 'The General Change Workflow on the canvas, with its stages from Submission to Review.',
		marks: [
			{ box: [554, 72, 52, 23], title: 'Start', text: 'Every workflow begins here.' },
			{ box: [554, 163, 146, 91], title: 'Stage', text: 'A main step of the change. The rows inside it are its statuses.' },
			{ box: [554, 346, 146, 91], number: 'right', title: 'CAB Evaluation', text: 'The approval stage. A rejected change ends here.' },
			{ box: [536, 480, 18, 40], title: 'Connections', text: 'Lines show where the change can go next.' },
			{ box: [554, 529, 146, 91], number: 'right', title: 'UAT', text: 'Testing before release.' },
			{ box: [459, 12, 63, 15], number: 'right', title: 'Version', text: 'Live records use the published version.' },
			{ box: [1473, 47, 73, 22], title: 'Add Node', text: 'Add a new step to the canvas.' },
			{ box: [1431, 7, 68, 26], title: 'Save', text: 'Keeps your edits. They do not affect live records until you publish.' },
		],
	},
	statusWorkflows: {
		image: statusWorkflows,
		alt: 'The Status Workflows page with switches for each allowed status change.',
		marks: [
			{ box: [10, 117, 190, 20], number: 'right', title: 'Record type', text: 'Incidents, service requests and problems each have their own map.' },
			{ box: [30, 206, 125, 17], number: 'right', title: 'Current status', text: 'The status the ticket is in now.' },
			{ box: [30, 231, 626, 20], number: 'left', title: 'Allowed', text: 'A blue switch means the agent can make this move.' },
			{ box: [664, 260, 626, 20], number: 'top', title: 'Not allowed', text: 'A grey switch means the server rejects the move.' },
		],
	},
	closureRules: {
		image: closureRules,
		alt: 'The Closure Rules page for incidents.',
		marks: [
			{ box: [10, 51, 158, 25], number: 'right', title: 'Record type', text: 'Set separate rules for incidents, problems and changes.' },
			{ box: [11, 127, 517, 36], title: 'Require a solution', text: 'The agent must describe the fix.' },
			{ box: [11, 165, 517, 35], title: 'Require all tasks completed', text: 'No task may be left open.' },
			{ box: [11, 202, 517, 35], title: 'Require satisfaction survey', text: 'The requester is asked to rate the work.' },
			{ box: [11, 240, 517, 38], title: 'Auto-close', text: 'Closes a resolved ticket after this many days. 0 turns it off.' },
			{ box: [539, 127, 777, 138], title: 'Required to resolve', text: 'Tick the fields that must be filled in first.' },
		],
	},
	recurringForm: {
		image: recurringForm,
		alt: 'The New Recurring Ticket form.',
		marks: [
			{ box: [180, 91, 408, 27], title: 'Name', text: 'What the schedule is called.' },
			{ box: [180, 252, 198, 27], title: 'Template', text: 'The incident template used for each ticket.' },
			{ box: [389, 252, 198, 27], number: 'right', title: 'Assignee', text: 'Who gets the ticket.' },
			{ box: [180, 307, 408, 27], title: 'Cron expression', text: 'When the ticket is created: minute, hour, day, month, weekday.' },
			{ box: [180, 358, 68, 18], title: 'Active', text: 'Turn off to pause the schedule.' },
		],
	},
	delegation: {
		image: delegation,
		alt: 'The New delegation form.',
		marks: [
			{ box: [213, 86, 262, 28], title: 'Scope', text: 'Which approvals to hand over.' },
			{ box: [213, 136, 262, 27], title: 'Delegate', text: 'The person who approves for you.' },
			{ box: [213, 185, 262, 28], title: 'From and To', text: 'Your dates away.' },
			{ box: [213, 235, 262, 78], title: 'Reason', text: 'Optional, for example “Annual leave”.' },
		],
	},
	scheduledTasks: {
		image: scheduledTasks,
		alt: 'The Scheduled Tasks page with health numbers, recovery actions and configured tasks.',
		marks: [
			{ box: [10, 51, 1303, 45], title: 'Health numbers', text: 'Failed runs, mail failures and the SLA backlog.' },
			{ box: [10, 108, 1303, 83], title: 'Operational attention', text: 'Problems that need someone to look.' },
			{ box: [10, 202, 1303, 275], title: 'Recovery actions', text: 'Start a job by hand, such as retrying failed emails.' },
			{ box: [10, 509, 647, 76], title: 'Auto-close', text: 'Closes old resolved tickets.' },
			{ box: [666, 509, 647, 76], title: 'SLA monitoring', text: 'Checks SLA deadlines every 5 minutes.' },
			{ box: [10, 593, 647, 76], title: 'OLA monitoring', text: 'Checks handoffs between internal teams every 5 minutes.' },
		],
	},
	conflictDetection: {
		image: conflictDetection,
		alt: 'The Conflict Detection page.',
		marks: [
			{ box: [13, 61, 754, 95], title: 'Overlapping changes', text: 'Warns about clashes and limits how many changes run together.' },
			{ box: [793, 126, 728, 108], number: 'top', title: 'Weekly blackout windows', text: 'Hours in the week when changes are blocked.' },
			{ box: [793, 270, 728, 62], number: 'left', title: 'Timezone', text: 'The timezone these hours are written in.' },
			{ box: [13, 395, 1521, 163], title: 'Freeze periods', text: 'Dates when no change may be scheduled. Emergency changes still go through.' },
		],
	},
	permissionProfiles: {
		image: permissionProfiles,
		alt: 'The Permission Profiles page with cards for each ready-made profile.',
		marks: [
			{ box: [1219, 61, 94, 26], title: 'New profile', text: 'Create your own.' },
			{ box: [10, 171, 427, 102], title: 'Profile card', text: 'Click a profile to select it. The other sections then edit that profile.' },
			{ box: [50, 195, 80, 12], number: 'right', title: 'Base role', text: 'The basic level: End User, Agent, Manager or Admin.' },
			{ box: [340, 181, 86, 16], number: 'top', title: 'Labels', text: '“System” means built in. “Active” means in use.' },
			{ box: [410, 245, 14, 14], title: 'Copy', text: 'Copy a profile, then adjust the copy.' },
		],
	},
	permissionMatrix: {
		image: permissionMatrix,
		alt: 'The permission matrix for the Operations Admin profile.',
		marks: [
			{ box: [43, 98, 124, 15], number: 'right', title: 'Selected profile', text: 'The profile you are editing.' },
			{ box: [11, 202, 1200, 45], title: 'One row per area', text: 'Tickets, problems, changes, assets and more.' },
			{ box: [854, 179, 350, 20], number: 'left', title: 'Rights', text: 'Create, read, update, delete, export and assign.' },
			{ box: [1018, 179, 34, 470], number: 'top', title: 'Example', text: 'This profile cannot delete tickets.' },
			{ box: [1227, 179, 76, 470], number: 'top', title: 'Sees', text: 'Which records are visible, such as Everything.' },
		],
	},
	assignmentGroups: {
		image: assignmentGroups,
		alt: 'The Assignment Groups page listing five support groups.',
		marks: [
			{ box: [1226, 9, 91, 26], title: 'New group', text: 'Create a group.' },
			{ box: [10, 52, 1306, 51], title: 'Totals', text: 'All, active, on-call and escalation groups.' },
			{ box: [20, 190, 200, 29], number: 'right', title: 'Name and scope', text: 'The group, and the part of the organisation it serves.' },
			{ box: [370, 160, 54, 246], number: 'top', title: 'Type', text: 'Support, escalation or on-call.' },
			{ box: [788, 160, 56, 246], number: 'top', title: 'Catch-all', text: 'Receives tickets that no rule matched.' },
			{ box: [1248, 197, 54, 17], title: 'Actions', text: 'Edit the group, manage its members or delete it.' },
		],
	},
	incidentTemplate: {
		image: incidentTemplate,
		alt: 'The form for a new incident template.',
		marks: [
			{ box: [10, 65, 1303, 27], number: 'top', title: 'Name', text: 'Shown when an agent picks a template.' },
			{ box: [10, 159, 1303, 27], number: 'top', title: 'Workflow', text: 'A published workflow that starts on each ticket made from this template.' },
			{ box: [10, 257, 137, 18], number: 'right', title: 'Available for requesters', text: 'Turn on to offer the template to requesters.' },
			{ box: [10, 284, 1303, 40], number: 'right', title: 'Priority, urgency and impact', text: 'Filled in for the agent.' },
			{ box: [10, 334, 1303, 40], number: 'right', title: 'Category and group', text: 'Sends the ticket to the right team.' },
			{ box: [10, 544, 1303, 85], number: 'corner', title: 'Field controls', text: 'Make a field required, hidden or read-only.' },
		],
	},
	taskTemplate: {
		image: taskTemplate,
		alt: 'The form for a new task template.',
		marks: [
			{ box: [10, 65, 1306, 27], number: 'top', title: 'Name', text: 'Shown when an agent adds a task.' },
			{ box: [10, 162, 649, 26], number: 'top', title: 'Available on', text: 'Tickets, problems, changes or all three.' },
			{ box: [667, 162, 649, 26], number: 'top', title: 'Planned minutes', text: 'How long the task should take.' },
			{ box: [10, 212, 1306, 26], number: 'top', title: 'Task title', text: 'The title each new task gets.' },
			{ box: [10, 261, 1306, 77], number: 'corner', title: 'Task details', text: 'Steps and checks for the person doing it.' },
			{ box: [10, 348, 176, 17], number: 'right', title: 'Private task', text: 'Hides the task from requesters.' },
		],
	},
	formRule: {
		image: formRule,
		alt: 'The New Form Rule form.',
		marks: [
			{ box: [149, 209, 231, 26], title: 'Execute when', text: 'The moment the rule runs, such as when the form opens.' },
			{ box: [149, 256, 231, 27], title: 'Applies to', text: 'Whose forms it changes.' },
			{ box: [388, 256, 231, 27], number: 'right', title: 'Execute on', text: 'New forms, edit forms or both.' },
			{ box: [149, 303, 470, 40], title: 'Templates', text: 'The templates the rule works on.' },
			{ box: [149, 352, 470, 38], title: 'Conditions', text: 'When the rule applies. With none, it always runs.' },
			{ box: [149, 400, 470, 52], title: 'Actions', text: 'What happens to the fields, such as showing them.' },
		],
	},
	priorityMatrix: {
		image: priorityMatrix,
		alt: 'The priority matrix with urgency in rows and impact in columns.',
		marks: [
			{ box: [14, 196, 100, 212], number: 'top', title: 'Urgency', text: 'How soon the work is needed.' },
			{ box: [311, 166, 1133, 24], number: 'top', title: 'Impact', text: 'How many people or services are affected.' },
			{ box: [828, 287, 99, 31], title: 'Result', text: 'Medium urgency and medium impact give Medium priority.' },
			{ box: [1389, 125, 136, 26], title: 'Reset and Save', text: 'Go back to the defaults, or keep your changes.' },
		],
	},
	notificationRules: {
		image: notificationRules,
		alt: 'The Notification Rules grid for tickets.',
		marks: [
			{ box: [13, 85, 204, 31], number: 'right', title: 'Record type', text: 'Tickets, problems, changes and CIs have separate grids.' },
			{ box: [14, 157, 1100, 32], title: 'Event', text: 'One line for each event and who hears about it.' },
			{ box: [1226, 130, 36, 472], number: 'top', title: 'Email', text: 'Tick to send by email.' },
			{ box: [1296, 130, 42, 472], number: 'top', title: 'In-app', text: 'Tick to show inside Opsore.' },
			{ box: [1372, 130, 36, 472], number: 'top', title: 'SMS', text: 'Greyed out until SMS is set up.' },
			{ box: [1444, 130, 38, 472], number: 'top', title: 'Chat', text: 'Tick to send to chat.' },
			{ box: [1354, 15, 112, 30], title: 'Reset to defaults', text: 'Undo all custom choices.' },
		],
	},
	serviceCategory: {
		image: serviceCategory,
		alt: 'The Service Category page listing six categories.',
		marks: [
			{ box: [1278, 22, 139, 25], number: 'top', title: 'New Service Category', text: 'Add a category.' },
			{ box: [1148, 22, 124, 25], title: 'Customize Catalog', text: 'Manage the items inside the categories.' },
			{ box: [74, 150, 260, 32], number: 'right', title: 'Category', text: 'The name, icon and description people see on the portal.' },
			{ box: [1366, 117, 76, 285], number: 'top', title: 'Catalog items', text: 'How many items the category holds.' },
			{ box: [1468, 117, 40, 285], number: 'top', title: 'Status', text: 'Switch off to hide the category and its items.' },
		],
	},
	modules: {
		image: modules,
		alt: 'The Modules page with a switch for each platform module.',
		marks: [
			{ box: [28, 109, 498, 50], title: 'Core module', text: 'Incident Management is always on.' },
			{ box: [535, 226, 498, 49], title: 'On', text: 'Automation Engine runs business rules, SLAs and scheduled tasks.' },
			{ box: [1042, 284, 499, 49], title: 'Off', text: 'This module is hidden from menus.' },
			{ box: [1493, 73, 48, 15], title: 'Total', text: 'How many modules are on.' },
			{ box: [1466, 26, 90, 21], title: 'Help Cards', text: 'Show or hide the tips at the top of pages.' },
		],
	},
	dataRetention: {
		image: dataRetention,
		alt: 'The Data Retention Policies page with one row for each data type.',
		marks: [
			{ box: [13, 227, 1508, 47], number: 'corner', title: 'Totals', text: 'Policies, records ready to purge and the last purge.' },
			{ box: [446, 292, 107, 470], number: 'top', title: 'Retention period', text: 'How long the data is kept.' },
			{ box: [664, 292, 46, 470], number: 'top', title: 'Enabled', text: 'Policies that run automatically.' },
			{ box: [774, 292, 114, 470], number: 'top', title: 'Archive before delete', text: 'Keep a copy before the data goes.' },
			{ box: [86, 397, 135, 18], number: 'right', title: 'Minimum', text: 'CERT-In data has a 180-day minimum.' },
			{ box: [1341, 338, 89, 25], number: 'right', title: 'Purge Now', text: 'Deletes expired data straight away. This cannot be undone.' },
		],
	},
	channels: {
		image: channels,
		alt: 'The Notification Channels page with Slack, Teams, PagerDuty and Twilio.',
		marks: [
			{ box: [1390, 20, 131, 30], title: 'New Integration', text: 'Connect a channel.' },
			{ box: [32, 136, 1470, 30], number: 'top', title: 'Test recipient', text: 'Where test messages are sent.' },
			{ box: [32, 215, 290, 30], number: 'right', title: 'Slack', text: 'Uses a webhook or a bot token.' },
			{ box: [32, 326, 330, 30], number: 'right', title: 'Microsoft Teams', text: 'Uses a connector webhook.' },
			{ box: [32, 436, 295, 30], number: 'right', title: 'PagerDuty', text: 'For on-call alerts.' },
			{ box: [32, 547, 245, 30], number: 'right', title: 'Twilio', text: 'SMS and voice calls.' },
		],
	},
} satisfies Record<string, Screenshot>;

export type ScreenshotName = keyof typeof screenshots;
