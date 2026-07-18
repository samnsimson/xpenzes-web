import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

interface BudgetPreview {
    category: string;
    spent: number;
    limit: number;
    status: "ok" | "warning" | "exceeded";
}

const budgets: BudgetPreview[] = [
    { category: "Subscriptions", spent: 62, limit: 80, status: "warning" },
    { category: "Groceries", spent: 340, limit: 500, status: "ok" },
    { category: "Dining out", spent: 210, limit: 200, status: "exceeded" },
];

const statusStyles: Record<BudgetPreview["status"], string> = {
    ok: "[&_[data-slot=progress-indicator]]:bg-primary",
    warning: "[&_[data-slot=progress-indicator]]:bg-chart-4",
    exceeded: "[&_[data-slot=progress-indicator]]:bg-destructive",
};

export function HeroMockup() {
    return (
        <Card className="w-full max-w-md shadow-xl ring-1 ring-foreground/10">
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Spend Radar</CardTitle>
                    <CardDescription>Monthly-equivalent commitment</CardDescription>
                </div>
                <Badge variant="secondary">This month</Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-3xl font-semibold tracking-tight">$1,842</p>
                        <p className="flex items-center gap-1 text-sm text-destructive">
                            <ArrowUpRight className="size-3.5" />
                            8% vs last month
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">Income</p>
                        <p className="flex items-center justify-end gap-1 text-sm font-medium text-primary">
                            <ArrowDownRight className="size-3.5 rotate-180" />
                            $3,200
                        </p>
                    </div>
                </div>
                <Separator />
                <div className="flex flex-col gap-4">
                    {budgets.map((budget) => (
                        <div key={budget.category} className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium">{budget.category}</span>
                                <span className="text-muted-foreground">
                                    ${budget.spent} / ${budget.limit}
                                </span>
                            </div>
                            <Progress value={Math.min((budget.spent / budget.limit) * 100, 100)} className={statusStyles[budget.status]} />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
