"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeSelect } from "@/components/theme-toggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ThemeDemo() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Theme Demo</CardTitle>
        <CardDescription>
          This component demonstrates how different UI elements look in the
          current theme
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Theme Selector</h4>
          <ThemeSelect />
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Buttons</h4>
          <div className="flex flex-wrap gap-2">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Inputs</h4>
          <div className="space-y-2">
            <Input placeholder="Enter some text..." />
            <Input placeholder="Another input field" />
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Text Colors</h4>
          <div className="space-y-1 text-sm">
            <p className="text-foreground">Foreground text</p>
            <p className="text-muted-foreground">Muted foreground text</p>
            <p className="text-primary">Primary text</p>
            <p className="text-secondary-foreground">Secondary text</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
