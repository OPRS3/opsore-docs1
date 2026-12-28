// All the text on the home pages. `page` is a file under src/content/docs (without the language
// folder); its title, description and reading time are filled in from that page.
import onePointDark from '../../assets/customers/1point1-dark.webp';
import onePointLight from '../../assets/customers/1point1-light.jpg';
import adroitDark from '../../assets/customers/adroit-dark.png';
import adroitLight from '../../assets/customers/adroit-light.png';
import type { ScreenshotName } from '../screenshots';

export type IconName = 'ticket' | 'wrench' | 'settings' | 'server' | 'workflow' | 'sparkles' | 'radar';

export interface HomeContent {
	minutes: (n: number) => string;
	questions: {
		eyebrow: string;
		title: string;
		more: string;
		items: { q: string; a: string; page: string }[];
	};
	video: { eyebrow: string; title: string; text: string; label: string; items: { title: string; text: string; page: string }[] };
	paths: {
		eyebrow: string;
		title: string;
		start: string;
		items: { role: string; icon: IconName; text: string; pages: string[] }[];
	};
	screens: {
		eyebrow: string;
		title: string;
		more: string;
		items: { name: ScreenshotName; label: string; text: string; page: string }[];
	};
	customers: { eyebrow: string; title: string };
	features: {
		eyebrow: string;
		title: string;
		more: string;
		items: { title: string; text: string; page: string; icon: IconName }[];
	};
	popular: { eyebrow: string; title: string; open: string; pages: string[] };
}

/** Companies using Opsore, shown on the home page. `light` and `dark` are the logos for each theme. */
export const customers = [
	{ name: '1Point1', light: onePointLight, dark: onePointDark },
	{ name: 'Adroit Synergies Pvt Ltd', light: adroitLight, dark: adroitDark },
];

/** Label for each folder of pages, as in the sidebar. */
export const categories: Record<string, string> = {
	'getting-started': 'Getting Started',
	'service-desk': 'Service Desk',
	'assets-cmdb': 'Assets & CMDB',
	admin: 'Admin Center',
};

const requester = ['getting-started/what-is-opsore', 'service-desk/self-service-portal', 'service-desk/knowledge-base'];
const technician = ['getting-started/interface-tour', 'service-desk/incidents', 'service-desk/problems', 'service-desk/changes'];
const admin = ['getting-started/guided-setup', 'admin/instance-config', 'admin/users-permissions', 'admin/sla-ola'];
const assetOwner = ['assets-cmdb/assets', 'assets-cmdb/cmdb', 'assets-cmdb/discovery-agents', 'assets-cmdb/vendors-contracts'];
const popular = [
	'service-desk/incidents',
	'service-desk/changes',
	'admin/sla-ola',
	'admin/automation',
	'service-desk/self-service-portal',
	'admin/modules',
	'admin/integrations-ai',
	'assets-cmdb/discovery-agents',
];

export const homeContent: Record<'en' | 'hinglish', HomeContent> = {
	en: {
		minutes: (n) => `${n} min`,
		questions: {
			eyebrow: 'Quick answers',
			title: 'New to Opsore? Start with these questions.',
			more: 'Read more',
			items: [
				{
					q: 'How do I report a problem?',
					a: 'Open the Self-Service Portal and choose Report an Issue. That creates an incident ticket, and you can follow it in My Tickets.',
					page: 'service-desk/self-service-portal',
				},
				{
					q: 'Incident or service request?',
					a: 'An incident means something is broken. A service request means you need something, like a new laptop. Both live in the same list.',
					page: 'service-desk/incidents',
				},
				{
					q: 'How is priority decided?',
					a: 'You pick the urgency and the impact. Opsore works out the priority from the two, and the SLA is applied from it.',
					page: 'service-desk/incidents',
				},
				{
					q: 'What should an admin set up first?',
					a: 'Follow the Guided Setup checklist. Sites and departments are mandatory, because ticket ownership and routing depend on them.',
					page: 'getting-started/guided-setup',
				},
				{
					q: 'Why can’t I see a menu or button?',
					a: 'What you see depends on your permission profile, and an admin can also switch whole modules off. Ask your admin to check both.',
					page: 'admin/users-permissions',
				},
			],
		},
		video: {
			eyebrow: 'Watch: 1 minute',
			title: 'IT service management, explained.',
			text: 'Every request gets a priority and an owner, so nothing gets lost. Four ideas do most of the work:',
			label: 'Video: what is IT service management?',
			items: [
				{ title: 'Incident', text: 'Something broke. Get it working again.', page: 'service-desk/incidents' },
				{ title: 'Problem', text: 'It keeps breaking. Fix the root cause.', page: 'service-desk/problems' },
				{ title: 'Change', text: 'You are updating something. Check it first.', page: 'service-desk/changes' },
				{ title: 'Service request', text: 'You need something. Order it and track it.', page: 'service-desk/self-service-portal' },
			],
		},
		paths: {
			eyebrow: 'Find your path',
			title: 'Pick your role and read in the right order.',
			start: 'Start here',
			items: [
				{ role: 'Requester', icon: 'ticket', text: 'Raise a ticket, request a service and check where things stand.', pages: requester },
				{ role: 'Technician', icon: 'wrench', text: 'Work on incidents, find root causes and plan changes.', pages: technician },
				{ role: 'Admin', icon: 'settings', text: 'Set Opsore up around the way your organisation works.', pages: admin },
				{ role: 'Asset owner', icon: 'server', text: 'Keep hardware, software, CIs and vendors on record.', pages: assetOwner },
			],
		},
		screens: {
			eyebrow: 'See it in Opsore',
			title: 'The screens you will use every day.',
			more: 'Read the guide',
			items: [
				{ name: 'slaDashboard', label: 'SLA Dashboard', page: 'service-desk/sla-dashboard', text: 'See which tickets are on time, at risk or late.' },
				{ name: 'slaOlaSettings', label: 'SLA & OLA', page: 'admin/sla-ola', text: 'Set how fast each priority must be answered and fixed.' },
				{ name: 'ticket', label: 'Tickets', page: 'service-desk/incidents', text: 'Every ticket shows its own SLA timer, owner and priority.' },
				{ name: 'itOperations', label: 'Analytics', page: 'service-desk/analytics', text: 'Charts for tickets, problems, changes and assets.' },
			],
		},
		customers: { eyebrow: 'Our customers', title: 'Companies on board with Opsore.' },
		features: {
			eyebrow: 'Where to start',
			title: 'Get more done with less manual work.',
			more: 'Learn more',
			items: [
				{ title: 'Automate the routine', text: 'Business rules, workflows and recurring tickets take care of the repeat work.', page: 'admin/automation', icon: 'workflow' },
				{ title: 'Put AI to work', text: 'Connect an AI provider, and link Opsore with your directory and other tools.', page: 'admin/integrations-ai', icon: 'sparkles' },
				{ title: 'Discover every device', text: 'Network scans and endpoint agents build your inventory for you.', page: 'assets-cmdb/discovery-agents', icon: 'radar' },
			],
		},
		popular: { eyebrow: 'Popular', title: 'Guides worth opening first.', open: 'Open', pages: popular },
	},
	hinglish: {
		minutes: (n) => `${n} min`,
		questions: {
			eyebrow: 'Jaldi jawab',
			title: 'Opsore mein naye hain? In sawaalon se shuru karein.',
			more: 'Aur padhein',
			items: [
				{
					q: 'Problem kaise report karun?',
					a: 'Self-Service Portal kholein aur Report an Issue chunein. Isse incident ticket ban jaata hai, jise aap My Tickets mein dekh sakte hain.',
					page: 'service-desk/self-service-portal',
				},
				{
					q: 'Incident ya service request?',
					a: 'Incident matlab kuch kharab hai. Service request matlab aapko kuch chahiye, jaise naya laptop. Dono ek hi list mein hote hain.',
					page: 'service-desk/incidents',
				},
				{
					q: 'Priority kaise tay hoti hai?',
					a: 'Aap urgency aur impact chunte hain. Opsore dono se priority nikaalta hai, aur SLA usi se lagta hai.',
					page: 'service-desk/incidents',
				},
				{
					q: 'Admin sabse pehle kya set kare?',
					a: 'Guided Setup checklist follow karein. Sites aur departments mandatory hain, kyunki ticket ownership aur routing unhi par chalte hain.',
					page: 'getting-started/guided-setup',
				},
				{
					q: 'Mujhe koi menu ya button kyun nahi dikh raha?',
					a: 'Kya dikhega, yeh aapke permission profile par depend karta hai, aur admin poora module bhi off kar sakta hai. Apne admin se dono check karwayein.',
					page: 'admin/users-permissions',
				},
			],
		},
		video: {
			eyebrow: 'Video: 1 minute',
			title: 'IT service management, aasaan bhasha mein.',
			text: 'Har request ko ek priority aur ek owner milta hai, taaki kuch chhoote nahi. Chaar baatein sabse zaroori hain:',
			label: 'Video: IT service management kya hai?',
			items: [
				{ title: 'Incident', text: 'Kuch kharab hua. Use phir se chalu karein.', page: 'service-desk/incidents' },
				{ title: 'Problem', text: 'Baar baar kharab hota hai. Asli wajah theek karein.', page: 'service-desk/problems' },
				{ title: 'Change', text: 'Kuch update karna hai. Pehle jaanch lein.', page: 'service-desk/changes' },
				{ title: 'Service request', text: 'Kuch chahiye. Request karein aur track karein.', page: 'service-desk/self-service-portal' },
			],
		},
		paths: {
			eyebrow: 'Apna raasta chunein',
			title: 'Apna role chunein aur sahi order mein padhein.',
			start: 'Yahan se shuru karein',
			items: [
				{ role: 'Requester', icon: 'ticket', text: 'Ticket raise karein, service maangein aur status dekhein.', pages: requester },
				{ role: 'Technician', icon: 'wrench', text: 'Incidents par kaam karein, root cause dhundhein aur changes plan karein.', pages: technician },
				{ role: 'Admin', icon: 'settings', text: 'Opsore ko apni organisation ke hisaab se set karein.', pages: admin },
				{ role: 'Asset owner', icon: 'server', text: 'Hardware, software, CIs aur vendors ka record rakhein.', pages: assetOwner },
			],
		},
		screens: {
			eyebrow: 'Opsore ke andar',
			title: 'Woh screens jo aap roz use karenge.',
			more: 'Guide padhein',
			items: [
				{ name: 'slaDashboard', label: 'SLA Dashboard', page: 'service-desk/sla-dashboard', text: 'Dekhein kaunse tickets time par, at risk ya late hain.' },
				{ name: 'slaOlaSettings', label: 'SLA & OLA', page: 'admin/sla-ola', text: 'Har priority ka response aur resolution time set karein.' },
				{ name: 'ticket', label: 'Tickets', page: 'service-desk/incidents', text: 'Har ticket par uska SLA timer, owner aur priority dikhta hai.' },
				{ name: 'itOperations', label: 'Analytics', page: 'service-desk/sla-dashboard', text: 'Tickets, problems, changes aur assets ke charts.' },
			],
		},
		customers: { eyebrow: 'Hamare customers', title: 'Yeh companies Opsore ke saath hain.' },
		features: {
			eyebrow: 'Kahan se shuru karein',
			title: 'Manual kaam kam, asli kaam zyada.',
			more: 'Aur jaanein',
			items: [
				{ title: 'Routine kaam automate karein', text: 'Business rules, workflows aur recurring tickets baar-baar wala kaam sambhaal lete hain.', page: 'admin/automation', icon: 'workflow' },
				{ title: 'AI ko kaam par lagayein', text: 'AI provider connect karein, aur Opsore ko apni directory aur doosre tools se jodein.', page: 'admin/integrations-ai', icon: 'sparkles' },
				{ title: 'Har device dhundhein', text: 'Network scans aur endpoint agents aapki inventory khud banate hain.', page: 'assets-cmdb/discovery-agents', icon: 'radar' },
			],
		},
		popular: { eyebrow: 'Popular', title: 'Yeh guides pehle kholein.', open: 'Kholein', pages: popular },
	},
};
