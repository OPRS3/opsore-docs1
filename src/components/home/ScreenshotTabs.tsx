import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Props = {
	label: string;
	more: string;
	items: { name: string; label: string; text: string; href: string }[];
} & Record<string, unknown>;

/** Each screenshot arrives from HomeSections.astro as a slot with the item's `name`. */
export function ScreenshotTabs({ label, more, items, ...slots }: Props) {
	return (
		<Tabs defaultValue={items[0].name} className="gap-5">
			<TabsList
				aria-label={label}
				className="grid w-full grid-cols-2 gap-1 rounded-2xl border bg-card p-1.5 group-data-[orientation=horizontal]/tabs:h-auto md:grid-cols-4"
			>
				{items.map((item) => (
					<TabsTrigger
						key={item.name}
						value={item.name}
						className="h-11 rounded-xl text-base after:hidden data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground"
					>
						{item.label}
					</TabsTrigger>
				))}
			</TabsList>
			{items.map((item) => (
				<TabsContent
					key={item.name}
					value={item.name}
					className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4"
				>
					<Card className="py-0 shadow-lg">
						<CardContent className="p-4 md:p-8">
							<div className="flex flex-wrap items-center justify-between gap-4">
								<p className="max-w-2xl text-lg leading-relaxed">{item.text}</p>
								<Button asChild className="rounded-full">
									<a href={item.href}>
										{more}
										<span className="sr-only">: {item.label}</span>
										<ArrowRight />
									</a>
								</Button>
							</div>
							{slots[item.name] as ReactNode}
						</CardContent>
					</Card>
				</TabsContent>
			))}
		</Tabs>
	);
}
