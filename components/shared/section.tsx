import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

export function Section({ className, ...props }: React.ComponentProps<"section">) {
    return (
        <section className={cn("scroll-mt-16 py-16 sm:py-24")} {...props}>
            <Container className={className}>{props.children}</Container>
        </section>
    );
}
