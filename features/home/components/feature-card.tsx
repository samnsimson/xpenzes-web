import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Feature } from "@/types";

export function FeatureCard({ icon: Icon, title, description }: Feature) {
    return (
        <Card className="hover-lift">
            <CardHeader>
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover/card:scale-110">
                    <Icon className="size-5" />
                </span>
                <CardTitle className="mt-3 text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription className="text-sm leading-relaxed">{description}</CardDescription>
            </CardContent>
        </Card>
    );
}
