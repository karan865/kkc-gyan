import * as React from 'react';
import {
  LayoutDashboard,
  Sun,
  Moon,
  Search,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Flame,
  MoreHorizontal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Toaster } from '@/components/ui/sonner';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

const SAMPLE_TREND = [
  { day: 'Mon', accuracy: 62 },
  { day: 'Tue', accuracy: 68 },
  { day: 'Wed', accuracy: 74 },
  { day: 'Thu', accuracy: 71 },
  { day: 'Fri', accuracy: 81 },
  { day: 'Sat', accuracy: 86 },
  { day: 'Sun', accuracy: 89 },
];

const CHART_CFG: ChartConfig = {
  accuracy: {
    label: 'Accuracy %',
    color: 'var(--brand)',
  },
};

export default function KitchenSink() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  });
  const [lang, setLang] = React.useState('both');
  const [goal, setGoal] = React.useState('35');
  const [checked, setChecked] = React.useState(true);
  const [switchOn, setSwitchOn] = React.useState(true);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem('pref:theme', next);
    } catch {
      // ignore
    }
  };

  return (
    <TooltipProvider>
      <Toaster position="bottom-right" />
      <main id="main-content" className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-7 sm:px-8">
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-xs)]">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-[11px] bg-[var(--brand-50)] text-[var(--brand)]">
                <LayoutDashboard className="size-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.08em] text-[var(--text-3)] uppercase">
                  Stage W1 · Website Design System
                </p>
                <h1 className="font-display text-2xl font-extrabold tracking-[-0.02em]">
                  Website Component Kitchen Sink
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="secondary" size="sm" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
                {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
              </Button>
              <Button
                size="sm"
                onClick={() => toast.success('Sonner toast works in ' + theme + ' mode')}
              >
                <Sparkles className="size-4" />
                Trigger Toast
              </Button>
              <Avatar className="size-9 border border-[var(--border)]">
                <AvatarFallback className="bg-[var(--brand)] text-xs font-bold text-white">
                  AS
                </AvatarFallback>
              </Avatar>
            </div>
          </header>

          {/* Typography & Tokens */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Typography, Bilingual Font Stack & Hero Surface</CardTitle>
                <CardDescription>
                  Inter Variable, Noto Sans Devanagari Variable, JetBrains Mono Variable (no Plus Jakarta Sans)
                </CardDescription>
              </div>
              <CardAction>
                <Badge variant="brand">Website Tokens</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                <p className="text-[17px] leading-[1.65] font-semibold">
                  If $2x + 3 = 11$, what is the value of $x^2 + 1$?
                </p>
                <p lang="hi" className="hi text-base leading-[1.75] font-medium text-[var(--text-2)]">
                  यदि $2x + 3 = 11$ है, तो $x^2 + 1$ का मान क्या होगा?
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="num font-display text-[28px] font-extrabold tracking-[-0.02em]">
                    168.5 / 200
                  </span>
                  <span className="mono rounded-lg bg-[var(--navy)] px-3 py-1 text-[22px] font-bold text-white">
                    14:58
                  </span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="rounded-[20px] p-6 text-white shadow-[var(--sh-lg)]"
                style={{
                  background:
                    'radial-gradient(600px 260px at 100% 0%, rgba(167,139,250,0.45), transparent 60%), linear-gradient(135deg, #111836 0%, #1e1b4b 45%, #3730a3 100%)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="glass">
                    <Flame className="size-3.5 text-orange-300" /> 5-Day Streak
                  </Badge>
                  <span className="num text-xs font-semibold text-indigo-200">20 / 35 Qs</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                  Hero Card & White/Glass Buttons
                </h2>
                <p className="mt-1 text-sm text-indigo-100/85">
                  Gradient hero surface reserved for key moments per D1 §1.3.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button variant="white" size="sm">
                    White Primary
                  </Button>
                  <Button variant="glass" size="sm">
                    Glass Secondary
                  </Button>
                </div>
              </motion.div>
            </CardContent>
          </Card>

          {/* Buttons & Badges */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Button Variants & Sizes (D1 §6)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="default">Primary (Green CTA)</Button>
                  <Button variant="outline-brand">Outline Brand</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="success">Save & Next</Button>
                  <Button variant="white">White</Button>
                  <Button variant="glass">Glass</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button size="sm">Small (32px)</Button>
                  <Button size="default">Default (40px)</Button>
                  <Button size="lg">Large (48px)</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badges, Progress & Skeletons</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="brand">Brand</Badge>
                  <Badge variant="free">FREE</Badge>
                  <Badge variant="success">
                    <CheckCircle2 className="size-3" /> Strong
                  </Badge>
                  <Badge variant="danger">
                    <AlertTriangle className="size-3" /> Critical
                  </Badge>
                  <Badge variant="warning">Needs Drill</Badge>
                  <Badge variant="info">Good</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="glass">Glass</Badge>
                </div>
                <Progress value={68} />
                <div className="grid grid-cols-3 gap-3">
                  <Skeleton className="h-9 w-full" />
                  <Skeleton className="h-9 w-full" />
                  <Skeleton className="h-9 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form controls, Tabs, Overlay triggers */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Tabs, ToggleGroup & Form Inputs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs defaultValue="tab1">
                  <TabsList>
                    <TabsTrigger value="tab1">Overview</TabsTrigger>
                    <TabsTrigger value="tab2">Syllabus</TabsTrigger>
                    <TabsTrigger value="tab3">History</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tab1" className="pt-2 text-sm text-[var(--text-2)]">
                    Tab content styled with surface/border tokens.
                  </TabsContent>
                  <TabsContent value="tab2" className="pt-2 text-sm text-[var(--text-2)]">
                    Grouped stage modules & topic counts.
                  </TabsContent>
                  <TabsContent value="tab3" className="pt-2 text-sm text-[var(--text-2)]">
                    Attempt history table and trends.
                  </TabsContent>
                </Tabs>

                <div className="flex flex-wrap items-center gap-4">
                  <ToggleGroup
                    type="single"
                    value={lang}
                    onValueChange={(v) => v && setLang(v)}
                  >
                    <ToggleGroupItem value="both">Both</ToggleGroupItem>
                    <ToggleGroupItem value="en">EN</ToggleGroupItem>
                    <ToggleGroupItem value="hi">हिं</ToggleGroupItem>
                  </ToggleGroup>

                  <Select value={goal} onValueChange={setGoal}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Daily goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="20">20 Questions</SelectItem>
                      <SelectItem value="35">35 Questions</SelectItem>
                      <SelectItem value="50">50 Questions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => setChecked(Boolean(v))}
                    />
                    Declaration agreed
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
                    Timer warnings
                  </label>
                  <RadioGroup defaultValue="strict" className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-sm">
                      <RadioGroupItem value="strict" /> Strict
                    </label>
                    <label className="flex items-center gap-1.5 text-sm">
                      <RadioGroupItem value="auto" /> Auto-save
                    </label>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dialogs, Sheet, Popover, Tooltip & Menu</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2.5">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Open Dialog
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Question Paper Preview</DialogTitle>
                      <DialogDescription>Dialog verified in {theme} theme.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button size="sm">Done</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Open AlertDialog
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Submit Section 1?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Once submitted you cannot return to this section.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Back to test</AlertDialogCancel>
                      <AlertDialogAction>Submit Section</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Open Sheet
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Mobile Drawer</SheetTitle>
                      <SheetDescription>Used for mobile sidebar & exam palette.</SheetDescription>
                    </SheetHeader>
                  </SheetContent>
                </Sheet>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Popover
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-60 text-sm">
                    Popover surface content.
                  </PopoverContent>
                </Popover>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon-sm" aria-label="Search shortcut">
                      <Search className="size-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Press Ctrl K</TooltipContent>
                </Tooltip>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon-sm" aria-label="More options">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Switch Exam</DropdownMenuItem>
                    <DropdownMenuItem>Keyboard Shortcuts</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardContent>
              <CardFooter className="text-xs text-[var(--text-3)]">
                Focus rings and portals inherit light/dark theme tokens.
              </CardFooter>
            </Card>
          </div>

          {/* Chart, Table, ScrollArea & Command */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recharts Accuracy Trend & Topic Table</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <ChartContainer config={CHART_CFG} className="h-[190px] w-full">
                  <AreaChart data={SAMPLE_TREND} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: 'var(--text-3)', fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-3)', fontSize: 12 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="accuracy"
                      stroke="var(--brand)"
                      strokeWidth={2}
                      fill="var(--brand-100)"
                    />
                  </AreaChart>
                </ChartContainer>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Topic</TableHead>
                      <TableHead>Attempts</TableHead>
                      <TableHead>Accuracy</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Trigonometry</TableCell>
                      <TableCell className="num">42</TableCell>
                      <TableCell className="num">45%</TableCell>
                      <TableCell>
                        <Badge variant="danger">Critical</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Number System</TableCell>
                      <TableCell className="num">65</TableCell>
                      <TableCell className="num">88%</TableCell>
                      <TableCell>
                        <Badge variant="success">Strong</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Command & ScrollArea</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Command className="rounded-[12px] border border-[var(--border)]">
                  <CommandInput placeholder="Search commands..." />
                  <CommandList>
                    <CommandEmpty>No results.</CommandEmpty>
                    <CommandGroup heading="Pages">
                      <CommandItem>Dashboard</CommandItem>
                      <CommandItem>Syllabus Library</CommandItem>
                      <CommandItem>Mock Tests</CommandItem>
                    </CommandGroup>
                  </CommandList>
                </Command>
                <ScrollArea className="h-24 rounded-[10px] border border-[var(--border)] p-3 text-xs text-[var(--text-2)]">
                  {Array.from({ length: 8 }, (_, idx) => (
                    <div key={idx} className="py-1">
                      Scrollable item #{idx + 1} · Styled scrollbar check
                    </div>
                  ))}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </TooltipProvider>
  );
}
