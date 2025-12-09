import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Keyboard, Play, FastForward, Rewind, Settings, Space } from "lucide-react";

const shortcuts = [
  {
    action: "Play / Pause",
    keys: "Spacebar",
    icon: <Space className="h-5 w-5 text-muted-foreground" />,
  },
  {
    action: "Rewind 5s",
    keys: "←",
    icon: <Rewind className="h-5 w-5 text-muted-foreground" />,
  },
  {
    action: "Fast Forward 5s",
    keys: "→",
    icon: <FastForward className="h-5 w-5 text-muted-foreground" />,
  },
];

export function ShortcutsPanel() {
  return (
    <Card className="sticky top-24 shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-black">
          <Keyboard className="h-6 w-6" />
          Keyboard Shortcuts
        </CardTitle>
        <CardDescription>Control playback with your keyboard once activated.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {shortcuts.map((shortcut) => (
            <li key={shortcut.action} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                {shortcut.icon}
                <span className="font-medium text-foreground">{shortcut.action}</span>
              </div>
              <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded border bg-muted px-2 font-mono text-sm font-medium text-muted-foreground">
                {shortcut.keys}
              </kbd>
            </li>
          ))}
        </ul>
        <Separator className="my-6" />
        <Button variant="outline" className="w-full" disabled>
          <Settings className="mr-2 h-4 w-4" />
          Customize Shortcuts
        </Button>
        <p className="text-xs text-muted-foreground mt-2 text-center">Customization coming soon!</p>
      </CardContent>
    </Card>
  );
}
