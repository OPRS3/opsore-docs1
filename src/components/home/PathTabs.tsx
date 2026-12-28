import { ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { IconName } from './content';
import { icons, type PageLink } from './icons';

interface Props {
	label: string;
	start: string;
	items: { role: string; icon: IconName; text: string; links: PageLink[] }[];
}

export function PathTabs({ label, start, items }: Props) {
	return (
		<Tabs defaultValue={items[0].role} className="gap-5">
			<TabsList
				aria-label={label}
				className="grid w-full grid-cols-2 gap-1 rounded-2xl border bg-card p-1.5 group-data-[orientation=horizontal]/tabs:h-auto md:grid-cols-4"
			>
				{items.map(({ role, icon }) => {
					const Icon = icons[icon];
					return (
						<TabsTrigger
							key={role}
							value={role}
							className="h-11 rounded-xl text-base after:hidden data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground"
						>
							<Icon />
							{role}
						</TabsTrigger>
					);
				})}
			</TabsList>
			{items.map(({ role, icon, text, links }) => {
				const Icon = icons[icon];
				return (
					<TabsContent
						key={role}
						value={role}
						className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4"
					>
						<Card className="overflow-hidden py-0 shadow-lg md:min-h-88">
							<CardContent className="grid flex-1 px-0 md:grid-cols-[2fr_3fr]">
								<div className="grid content-center justify-items-start gap-4 bg-secondary p-8 text-foreground">
									<span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
										<Icon className="size-7" />
									</span>
									<p className="text-3xl leading-tight font-bold">{role}</p>
									<p className="text-base leading-relaxed">{text}</p>
									<Button asChild size="lg" className="mt-2 rounded-full">
										<a href={links[0].href}>
											{start}
											<span className="sr-only">: {links[0].title}</span>
											<ArrowRight />
										</a>
									</Button>
								</div>
								<ol className="grid content-center p-4 md:p-8">
									{links.map((link, i) => (
										<li key={link.href} className="relative">
											{i < links.length - 1 && (
												<span aria-hidden className="absolute top-10 -bottom-3 left-[1.6875rem] w-0.5 bg-border" />
											)}
											<a href={link.href} className="group relative flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-muted">
												<span
													aria-hidden
													className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-primary bg-card text-sm font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
												>
													{i + 1}
												</span>
												<span className="flex-1 font-semibold">{link.title}</span>
												<span className="flex items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground">
													<Clock className="size-3.5" />
													{link.time}
												</span>
											</a>
										</li>
									))}
								</ol>
							</CardContent>
						</Card>
					</TabsContent>
				);
			})}
		</Tabs>
	);
}
