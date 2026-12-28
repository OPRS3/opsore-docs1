import { ArrowRight, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import type { PageLink } from './icons';

interface Props {
	label: string;
	open: string;
	items: PageLink[];
}

export function GuideCarousel({ label, open, items }: Props) {
	return (
		<Carousel aria-label={label} opts={{ align: 'start', slidesToScroll: 'auto' }}>
			{/* Vertical padding leaves room for the hover lift and shadow. */}
			<CarouselContent className="py-3">
				{items.map((link) => (
					<CarouselItem key={link.href} className="basis-4/5 sm:basis-1/2 lg:basis-1/4">
						<a
							href={link.href}
							className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
						>
							<Card className="h-full gap-4 transition duration-300 group-hover:border-primary group-hover:shadow-xl motion-safe:group-hover:-translate-y-1.5">
								<CardHeader className="flex-1 content-start gap-3">
									<Badge variant="secondary">{link.category}</Badge>
									<CardTitle className="text-lg leading-snug">{link.title}</CardTitle>
									<CardDescription className="leading-relaxed">{link.description}</CardDescription>
								</CardHeader>
								<CardFooter className="justify-between text-sm">
									<span className="flex items-center gap-1.5 text-muted-foreground">
										<Clock className="size-3.5" />
										{link.time}
									</span>
									<span className="flex items-center gap-1 font-semibold text-primary dark:text-ring">
										{open}
										<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
									</span>
								</CardFooter>
							</Card>
						</a>
					</CarouselItem>
				))}
			</CarouselContent>
			<div className="mt-3 flex justify-end gap-2">
				<CarouselPrevious className="static size-11 translate-y-0 bg-card" />
				<CarouselNext className="static size-11 translate-y-0 bg-card" />
			</div>
		</Carousel>
	);
}
