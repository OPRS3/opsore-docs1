import { Radar, Server, Settings, Sparkles, Ticket, Workflow, Wrench, type LucideIcon } from 'lucide-react';
import type { IconName } from './content';

export const icons: Record<IconName, LucideIcon> = {
	ticket: Ticket,
	wrench: Wrench,
	settings: Settings,
	server: Server,
	workflow: Workflow,
	sparkles: Sparkles,
	radar: Radar,
};

/** A page of the docs, ready to link to. */
export interface PageLink {
	title: string;
	description?: string;
	href: string;
	time: string;
	category: string;
}
