import { ArrowRight, MessageCircleQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { PageLink } from './icons';

interface Props {
	label: string;
	more: string;
	items: { q: string; a: string; link: PageLink }[];
}

export function QuestionTabs({ label, more, items }: Props) {
	return (
		<Tabs defaultValue="0" orientation="vertical" className="grid gap-5 md:grid-cols-2 md:gap-8">
			<TabsList aria-label={label} className="w-full gap-1.5 bg-transparent p-0">
				{items.map(({ q }, i) => (
					<TabsTrigger
						key={q}
						value={String(i)}
						className="h-auto gap-3 rounded-xl border-border bg-card/70 px-5 py-4 text-left text-base whitespace-normal after:hidden data-[state=active]:border-primary data-[state=active]:bg-card data-[state=active]:font-semibold data-[state=active]:shadow-md dark:data-[state=active]:border-primary dark:data-[state=active]:bg-card"
					>
						<span className="flex-1">{q}</span>
						<ArrowRight className="text-primary opacity-0 transition-opacity [[data-state=active]>&]:opacity-100 dark:text-ring" />
					</TabsTrigger>
				))}
			</TabsList>
			{items.map(({ q, a, link }, i) => (
				<TabsContent
					key={q}
					value={String(i)}
					className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in-0 motion-safe:slide-in-from-right-6"
				>
					<Card className="relative h-full min-h-72 justify-center overflow-hidden border-0 bg-linear-to-br from-[#0a1a7a] to-[#5148e5] text-white shadow-xl">
						<MessageCircleQuestion aria-hidden className="absolute -right-8 -bottom-8 size-48 opacity-10" />
						<CardContent className="relative grid justify-items-start gap-5 px-8">
							<p className="text-2xl leading-tight font-bold">{q}</p>
							<p className="text-base leading-relaxed text-white/90">{a}</p>
							<Button asChild size="lg" className="rounded-full bg-white text-[#0b1033] hover:bg-white/85">
								<a href={link.href}>
									{more}
									<span className="sr-only">: {link.title}</span>
									<ArrowRight />
								</a>
							</Button>
						</CardContent>
					</Card>
				</TabsContent>
			))}
		</Tabs>
	);
}
