import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

export function Section({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<"section"> & { containerClassName?: string }) {
  return (
    <section className={cn("scroll-mt-16 py-16 sm:py-24", className)} {...props}>
      <Container className={containerClassName}>{props.children}</Container>
    </section>
  );
}
