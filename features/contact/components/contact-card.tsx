import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

export function ContactCard() {
    return (
        <Card className="mx-auto max-w-lg">
            <CardHeader className="items-center text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Mail className="size-5" />
                </span>
                <CardTitle className="mt-2 text-xl">Email us</CardTitle>
                <CardDescription>Questions, feedback, or want to be notified when Xpenzes launches? We read every message.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <Button size="lg" render={<a href={`mailto:${siteConfig.contactEmail}`} />} nativeButton={false}>
                    {siteConfig.contactEmail}
                </Button>
            </CardContent>
        </Card>
    );
}
