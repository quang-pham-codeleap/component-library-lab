import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/library/shadcn/card'
import { Button } from '@/components/library/shadcn/button'
import { Badge } from '@/components/library/shadcn/badge'
import { Switch } from '@/components/library/shadcn/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/shadcn/select'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/library/shadcn/alert'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/library/shadcn/tooltip'
import { Separator } from '@/components/library/shadcn/separator'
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
} from '@/components/library/shadcn/alert-dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/library/shadcn/dropdown-menu'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/library/shadcn/collapsible'
import {
  Clock,
  Shield,
  Bell,
  Plus,
  X,
  AlertTriangle,
  ChevronDown,
  CheckCircle2,
  Lightbulb,
  Link,
  Mail,
  FlaskConical,
  HelpCircle,
  UserPlus,
  Globe,
} from 'lucide-react'

const translations = {
  de: {
    breadcrumb: 'Managed Hosting / Einstellungen',
    pageTitle: 'Wartung & Benachrichtigungen',
    save: 'Speichern',
    saved: 'Gespeichert',
    test: 'Test',
    scenarioNone: 'Kein Update',
    scenarioHotfixAuto: 'Hotfix (auto)',
    scenarioHotfixManual: 'Hotfix (manuell)',
    scenarioMinorAuto: 'Minor (auto)',
    scenarioMinorManual: 'Minor (manuell)',
    scenarioMajorAuto: 'Major (auto)',
    scenarioMajorManual: 'Major (manuell)',
    langLabel: 'Sprache',
    scenarioLabel: 'Szenario',
    upToDate: 'Ihre JTL-Wawi ist auf dem aktuellen Stand',
    upToDatePrefix: 'Version',
    upToDateSuffix: 'Zuletzt aktualisiert am',
    lastUpdateDate: '28. Februar 2026',
    newVersion: 'Neue Version verfügbar',
    hotfix: 'Hotfix',
    minorUpdate: 'Minor-Update',
    majorUpdate: 'Major-Update',
    plannedInstall: 'Geplante Installation',
    hotfixAutoMsg:
      'Dieses sicherheitskritische Update wird zeitnah automatisch eingespielt \u2013 ggf. auch au\u00DFerhalb Ihres regul\u00E4ren Wartungsfensters.',
    autoMsgPrefix:
      'Wird automatisch im n\u00E4chsten Wartungsfenster eingespielt:',
    autoActive: 'Automatische Installation aktiv',
    manualRequired: 'Manuelle Freigabe erforderlich',
    manualMsgPrefix:
      'Dieses Update wartet auf Ihre Freigabe. Nach der Freigabe wird es im n\u00E4chsten Wartungsfenster eingespielt:',
    hotfixManualHint:
      'Bei sicherheitskritischen Hotfixes empfehlen wir eine zeitnahe Freigabe.',
    approveBtn: 'Update freigeben',
    approveTitle: 'Update freigeben?',
    approveDescPrefix: 'Nach der Freigabe wird JTL-Wawi',
    approveDescSuffix:
      'im n\u00E4chsten Wartungsfenster installiert. Dieser Vorgang kann nicht r\u00FCckg\u00E4ngig gemacht werden.',
    approveConfirm: 'Ja, Update freigeben',
    cancel: 'Abbrechen',
    approved:
      'Freigabe erteilt \u2013 wird im n\u00E4chsten Wartungsfenster installiert',
    maintenanceTitle: 'Wartungsfenster',
    maintenanceDesc:
      'Legen Sie fest, wann Wartungsarbeiten an Ihrer Instanz durchgef\u00FChrt werden d\u00FCrfen. Au\u00DFerhalb dieses Fensters werden keine geplanten Wartungen vorgenommen, damit Ihr Tagesgesch\u00E4ft nicht beeintr\u00E4chtigt wird.',
    prefWindow: 'Bevorzugtes Wartungsfenster',
    prefWindowDesc:
      'Das Fenster muss mindestens 2 Stunden umfassen, damit gen\u00FCgend Zeit f\u00FCr Wartungsarbeiten und anschlie\u00DFende Pr\u00FCfungen bleibt.',
    to: 'bis',
    timezone: 'Uhr (MEZ)',
    windowTooShort: 'Wartungsfenster zu kurz',
    windowTooShortDesc:
      'Das Wartungsfenster muss mindestens 2 Stunden umfassen. Ein k\u00FCrzeres Fenster reicht nicht aus, um Wartungsarbeiten zuverl\u00E4ssig durchzuf\u00FChren und die Instanz anschlie\u00DFend zu verifizieren.',
    blackouts: 'Wartungssperren (Blackout-Perioden)',
    blackoutsDesc:
      'Definieren Sie Zeitr\u00E4ume, in denen keine Wartungen durchgef\u00FChrt werden d\u00FCrfen. In diesen Perioden werden auch automatische Updates zur\u00FCckgehalten.',
    addBlackout: 'Wartungssperre hinzuf\u00FCgen',
    blackoutPlaceholder: 'Bezeichnung, z.B. Inventur',
    add: 'Hinzuf\u00FCgen',
    updateBehavior: 'Update-Verhalten',
    updateBehaviorDesc:
      'Steuern Sie, wie JTL-Wawi Updates auf Ihrer Instanz eingespielt werden. Bei automatischen Updates wird die neue Version im n\u00E4chsten Wartungsfenster installiert.',
    hotfixes: 'Hotfixes',
    hotfixExample: '(z.B. 2.1.1 \u2192 2.1.2)',
    hotfixDesc:
      'Kritische Fehlerbehebungen und Sicherheitspatches. Werden zeitnah bereitgestellt.',
    hotfixManualWarn:
      'Hotfixes enthalten h\u00E4ufig sicherheitskritische Patches. Bei manueller Freigabe kann Ihre Instanz bis zur Freigabe verwundbar sein. Wir empfehlen dringend die automatische Installation.',
    minorUpdates: 'Minor-Updates',
    minorExample: '(z.B. 2.1 \u2192 2.2)',
    minorDesc:
      'Neue Funktionen und Verbesserungen innerhalb der aktuellen Hauptversion.',
    minorManualHint:
      'Wir empfehlen, Minor-Updates automatisch einspielen zu lassen. So stellen Sie sicher, dass Ihnen wichtige Neuerungen und insbesondere sicherheitskritische Verbesserungen immer zeitnah bereitstehen.',
    majorUpdates: 'Major-Updates',
    majorExample: '(z.B. 2.0 \u2192 3.0)',
    majorDesc:
      'Gr\u00F6\u00DFere Funktions\u00E4nderungen und neue Hauptversionen. Wir empfehlen, diese vorab zu pr\u00FCfen.',
    majorAutoWarn:
      'Major-Updates werden automatisch im n\u00E4chsten Wartungsfenster eingespielt. Bitte stellen Sie sicher, dass Ihre Workflows und Drittanbieter-Plugins kompatibel sind.',
    automatic: 'Automatisch',
    manualApproval: 'Manuelle Freigabe',
    notifTitle: 'Benachrichtigungen',
    notifDesc:
      'Konfigurieren Sie, \u00FCber welche Ereignisse Sie informiert werden m\u00F6chten und wer die Benachrichtigungen erh\u00E4lt. So behalten Sie den \u00DCberblick \u00FCber den Zustand Ihrer Instanz.',
    channels: 'Benachrichtigungskan\u00E4le',
    channelsDesc:
      'W\u00E4hlen Sie, \u00FCber welche Kan\u00E4le Sie Benachrichtigungen erhalten m\u00F6chten.',
    email: 'E-Mail',
    webhook: 'Webhook',
    comingSoon: 'Coming soon',
    eventsTitle: 'Ereignisse',
    eventsDesc:
      'Aktivieren oder deaktivieren Sie einzelne Ereignistypen. Aktive Ereignisse werden \u00FCber alle konfigurierten Kan\u00E4le versendet.',
    allActive: 'Alle aktiv',
    partiallyActive: 'Teilweise aktiv',
    allDisabled: 'Alle deaktiviert',
    leadTime: 'Vorlaufzeit:',
    day1: '1 Tag',
    day3: '3 Tage',
    day5: '5 Tage',
    day7: '7 Tage',
    recipients: 'Empf\u00E4nger',
    recipientsDesc:
      'Alle hier aufgef\u00FChrten Personen erhalten die oben aktivierten Benachrichtigungen \u00FCber die konfigurierten Kan\u00E4le.',
    selectEmployee: 'Mitarbeiter ausw\u00E4hlen',
    selectPlaceholder: '\u2013 Bitte w\u00E4hlen \u2013',
    addRecipient: 'Empf\u00E4nger hinzuf\u00FCgen',
    recipientHintPrefix:
      'Sie m\u00F6chten einen weiteren Empf\u00E4nger hinzuf\u00FCgen? Laden Sie ihn \u00FCber',
    recipientHintLink: '\u201EMitarbeitende\u201C',
    recipientHintSuffix: 'ein.',
    footer:
      '\u00C4nderungen werden erst nach Klick auf \u201ESpeichern\u201C \u00FCbernommen. Bereits geplante Wartungen bleiben von nachtr\u00E4glichen \u00C4nderungen unber\u00FChrt.',
    events: {
      maintenance_scheduled: {
        label: 'Geplante Wartung',
        desc: 'Ank\u00FCndigung bevorstehender Wartungsfenster mit voraussichtlicher Dauer.',
        tooltip:
          'Sicherheitskritische Hotfixes k\u00F6nnen auch au\u00DFerhalb des regul\u00E4ren Wartungsfensters eingespielt werden. In diesem Fall kann die konfigurierte Vorlaufzeit nicht garantiert werden.',
      },
      maintenance_completed: {
        label: 'Wartung abgeschlossen',
        desc: 'Best\u00E4tigung nach Abschluss einer Wartung inkl. Zusammenfassung der \u00C4nderungen.',
      },
      update_available: {
        label: 'Update verf\u00FCgbar',
        desc: 'Neue JTL-Wawi Version verf\u00FCgbar. Bei manueller Update-Policy ist eine Freigabe erforderlich.',
      },
      update_applied: {
        label: 'Update eingespielt',
        desc: 'Best\u00E4tigung nach erfolgreichem Update mit Versionsnummer und Changelog-Link.',
      },
      backup_failed: {
        label: 'Backup fehlgeschlagen',
        desc: 'Sofortige Benachrichtigung wenn ein geplantes Backup nicht erfolgreich durchgef\u00FChrt werden konnte.',
      },
      performance_warning: {
        label: 'Performance-Warnung',
        desc: 'Hinweis bei ungew\u00F6hnlich hoher Ressourcenauslastung oder Antwortzeiten.',
      },
      incident: {
        label: 'St\u00F6rung / Incident',
        desc: 'Benachrichtigung bei ungeplanten Ausf\u00E4llen oder Einschr\u00E4nkungen Ihrer Instanz.',
      },
    },
    days: [
      'Montag',
      'Dienstag',
      'Mittwoch',
      'Donnerstag',
      'Freitag',
      'Samstag',
      'Sonntag',
    ],
  },
  en: {
    breadcrumb: 'Managed Hosting / Settings',
    pageTitle: 'Maintenance & Notifications',
    save: 'Save',
    saved: 'Saved',
    test: 'Test',
    scenarioNone: 'No update',
    scenarioHotfixAuto: 'Hotfix (auto)',
    scenarioHotfixManual: 'Hotfix (manual)',
    scenarioMinorAuto: 'Minor (auto)',
    scenarioMinorManual: 'Minor (manual)',
    scenarioMajorAuto: 'Major (auto)',
    scenarioMajorManual: 'Major (manual)',
    langLabel: 'Language',
    scenarioLabel: 'Scenario',
    upToDate: 'Your JTL-Wawi is up to date',
    upToDatePrefix: 'Version',
    upToDateSuffix: 'Last updated on',
    lastUpdateDate: 'February 28, 2026',
    newVersion: 'New version available',
    hotfix: 'Hotfix',
    minorUpdate: 'Minor Update',
    majorUpdate: 'Major Update',
    plannedInstall: 'Scheduled installation',
    hotfixAutoMsg:
      'This security-critical update will be applied automatically as soon as possible \u2013 potentially outside your regular maintenance window.',
    autoMsgPrefix:
      'Will be automatically installed during the next maintenance window:',
    autoActive: 'Automatic installation active',
    manualRequired: 'Manual approval required',
    manualMsgPrefix:
      'This update is awaiting your approval. Once approved, it will be installed during the next maintenance window:',
    hotfixManualHint:
      'For security-critical hotfixes, we recommend approving promptly.',
    approveBtn: 'Approve update',
    approveTitle: 'Approve update?',
    approveDescPrefix: 'Once approved, JTL-Wawi',
    approveDescSuffix:
      'will be installed during the next maintenance window. This action cannot be undone.',
    approveConfirm: 'Yes, approve update',
    cancel: 'Cancel',
    approved:
      'Approved \u2013 will be installed during the next maintenance window',
    maintenanceTitle: 'Maintenance Window',
    maintenanceDesc:
      'Define when maintenance may be performed on your instance. No scheduled maintenance will occur outside this window, ensuring your daily operations are not disrupted.',
    prefWindow: 'Preferred maintenance window',
    prefWindowDesc:
      'The window must be at least 2 hours long to allow sufficient time for maintenance and subsequent verification.',
    to: 'to',
    timezone: '(CET)',
    windowTooShort: 'Maintenance window too short',
    windowTooShortDesc:
      'The maintenance window must be at least 2 hours. A shorter window is not sufficient to reliably perform maintenance and verify the instance afterwards.',
    blackouts: 'Maintenance Blackouts',
    blackoutsDesc:
      'Define periods during which no maintenance may be performed. Automatic updates will also be held back during these periods.',
    addBlackout: 'Add blackout period',
    blackoutPlaceholder: 'Label, e.g. Inventory',
    add: 'Add',
    updateBehavior: 'Update Behavior',
    updateBehaviorDesc:
      'Control how JTL-Wawi updates are applied to your instance. Automatic updates will be installed during the next maintenance window.',
    hotfixes: 'Hotfixes',
    hotfixExample: '(e.g. 2.1.1 \u2192 2.1.2)',
    hotfixDesc: 'Critical bug fixes and security patches. Delivered promptly.',
    hotfixManualWarn:
      'Hotfixes often contain security-critical patches. With manual approval, your instance may remain vulnerable until the update is approved. We strongly recommend automatic installation.',
    minorUpdates: 'Minor Updates',
    minorExample: '(e.g. 2.1 \u2192 2.2)',
    minorDesc:
      'New features and improvements within the current major version.',
    minorManualHint:
      'We recommend applying minor updates automatically. This ensures you always have access to important improvements and security enhancements in a timely manner.',
    majorUpdates: 'Major Updates',
    majorExample: '(e.g. 2.0 \u2192 3.0)',
    majorDesc:
      'Significant feature changes and new major versions. We recommend reviewing these beforehand.',
    majorAutoWarn:
      'Major updates will be automatically installed during the next maintenance window. Please ensure your workflows and third-party plugins are compatible.',
    automatic: 'Automatic',
    manualApproval: 'Manual approval',
    notifTitle: 'Notifications',
    notifDesc:
      'Configure which events you want to be notified about and who receives the notifications. Stay informed about the status of your instance.',
    channels: 'Notification channels',
    channelsDesc:
      'Choose which channels you want to receive notifications through.',
    email: 'Email',
    webhook: 'Webhook',
    comingSoon: 'Coming soon',
    eventsTitle: 'Events',
    eventsDesc:
      'Enable or disable individual event types. Active events will be sent through all configured channels.',
    allActive: 'All active',
    partiallyActive: 'Partially active',
    allDisabled: 'All disabled',
    leadTime: 'Lead time:',
    day1: '1 day',
    day3: '3 days',
    day5: '5 days',
    day7: '7 days',
    recipients: 'Recipients',
    recipientsDesc:
      'All listed persons will receive the enabled notifications through the configured channels.',
    selectEmployee: 'Select employee',
    selectPlaceholder: '\u2013 Please select \u2013',
    addRecipient: 'Add recipient',
    recipientHintPrefix: 'Want to add another recipient? Invite them via',
    recipientHintLink: '"Employees"',
    recipientHintSuffix: '.',
    footer:
      'Changes only take effect after clicking "Save". Already scheduled maintenance windows remain unaffected by subsequent changes.',
    events: {
      maintenance_scheduled: {
        label: 'Scheduled Maintenance',
        desc: 'Notification of upcoming maintenance windows with estimated duration.',
        tooltip:
          'Security-critical hotfixes may also be applied outside the regular maintenance window. In this case, the configured lead time cannot be guaranteed.',
      },
      maintenance_completed: {
        label: 'Maintenance Completed',
        desc: 'Confirmation after maintenance completion including a summary of changes.',
      },
      update_available: {
        label: 'Update Available',
        desc: 'New JTL-Wawi version available. Manual approval required if manual update policy is set.',
      },
      update_applied: {
        label: 'Update Applied',
        desc: 'Confirmation after a successful update with version number and changelog link.',
      },
      backup_failed: {
        label: 'Backup Failed',
        desc: 'Immediate notification if a scheduled backup could not be completed successfully.',
      },
      performance_warning: {
        label: 'Performance Warning',
        desc: 'Alert on unusually high resource usage or response times.',
      },
      incident: {
        label: 'Incident',
        desc: 'Notification of unplanned outages or restrictions affecting your instance.',
      },
    },
    days: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
  },
}

const HOURS = Array.from(
  { length: 24 },
  (_, i) => `${String(i).padStart(2, '0')}:00`,
)
const EVENT_KEYS = [
  'maintenance_scheduled',
  'maintenance_completed',
  'update_available',
  'update_applied',
  'backup_failed',
  'performance_warning',
  'incident',
]
const DEFAULT_ENABLED = {
  maintenance_scheduled: true,
  maintenance_completed: true,
  update_available: true,
  update_applied: true,
  backup_failed: true,
  performance_warning: false,
  incident: true,
}
const DE_DAYS = [
  'Montag',
  'Dienstag',
  'Mittwoch',
  'Donnerstag',
  'Freitag',
  'Samstag',
  'Sonntag',
]

export function ManagedHostingSettings() {
  const [lang, setLang] = useState('en')
  const t = translations[lang]

  const [mw, setMw] = useState({ day: 'Montag_0', from: '02:00', to: '06:00' })
  const [blackouts, setBlackouts] = useState([
    {
      id: 1,
      label: 'Black Friday / Cyber Monday',
      from: '2025-11-24',
      to: '2025-12-02',
    },
    {
      id: 2,
      label: lang === 'de' ? 'Weihnachtsgesch\u00E4ft' : 'Holiday Season',
      from: '2025-12-10',
      to: '2025-12-27',
    },
  ])
  const [showBlackoutForm, setShowBlackoutForm] = useState(false)
  const [newBo, setNewBo] = useState({ label: '', from: '', to: '' })
  const [updatePolicy, setUpdatePolicy] = useState({
    hotfix: 'auto',
    minor: 'auto',
    major: 'manual',
  })
  const [notifChannels, setNotifChannels] = useState({ email: true })
  const [eventStates, setEventStates] = useState(DEFAULT_ENABLED)
  const [leadDays, setLeadDays] = useState('3')
  const [recipients, setRecipients] = useState([
    { id: 1, name: 'Markus Schmidt', email: 'admin@beispiel-shop.de' },
    { id: 2, name: 'Julia Braun', email: 'gf@beispiel-shop.de' },
  ])
  const existingUsers = [
    {
      id: 'u1',
      name: 'Anna M\u00FCller',
      email: 'anna.mueller@beispiel-shop.de',
    },
    { id: 'u2', name: 'Thomas Weber', email: 't.weber@beispiel-shop.de' },
    { id: 'u3', name: 'Sarah Koch', email: 's.koch@beispiel-shop.de' },
    { id: 'u4', name: 'Markus Schmidt', email: 'admin@beispiel-shop.de' },
    { id: 'u5', name: 'Julia Braun', email: 'gf@beispiel-shop.de' },
  ]
  const [showRecForm, setShowRecForm] = useState(false)
  const [newRec, setNewRec] = useState({ userId: '' })
  const [showSaved, setShowSaved] = useState(false)
  const [maintenanceOpen, setMaintenanceOpen] = useState(true)
  const [notifOpen, setNotifOpen] = useState(true)
  const handleSave = () => {
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2500)
  }

  const [debugScenario, setDebugScenario] = useState('hotfix_auto')
  const [manualApproved, setManualApproved] = useState(false)

  const scenarioKeys = [
    'none',
    'hotfix_auto',
    'hotfix_manual',
    'minor_auto',
    'minor_manual',
    'major_auto',
    'major_manual',
  ]
  const scenarioLabels = {
    none: t.scenarioNone,
    hotfix_auto: t.scenarioHotfixAuto,
    hotfix_manual: t.scenarioHotfixManual,
    minor_auto: t.scenarioMinorAuto,
    minor_manual: t.scenarioMinorManual,
    major_auto: t.scenarioMajorAuto,
    major_manual: t.scenarioMajorManual,
  }
  const scenarioData = {
    none: null,
    hotfix_auto: {
      type: 'hotfix',
      version: '2.1.2',
      from: '2.1.1',
      policy: 'auto',
    },
    hotfix_manual: {
      type: 'hotfix',
      version: '2.1.2',
      from: '2.1.1',
      policy: 'manual',
    },
    minor_auto: {
      type: 'minor',
      version: '2.2.0',
      from: '2.1.1',
      policy: 'auto',
    },
    minor_manual: {
      type: 'minor',
      version: '2.2.0',
      from: '2.1.1',
      policy: 'manual',
    },
    major_auto: {
      type: 'major',
      version: '3.0.0',
      from: '2.1.1',
      policy: 'auto',
    },
    major_manual: {
      type: 'major',
      version: '3.0.0',
      from: '2.1.1',
      policy: 'manual',
    },
  }
  const activeUpdate = scenarioData[debugScenario]
  const typeLabel = {
    hotfix: t.hotfix,
    minor: t.minorUpdate,
    major: t.majorUpdate,
  }

  const toggleEvent = (key) => setEventStates((s) => ({ ...s, [key]: !s[key] }))
  const allEnabled = EVENT_KEYS.every((k) => eventStates[k])
  const someEnabled = EVENT_KEYS.some((k) => eventStates[k])
  const removeBlackout = (id) =>
    setBlackouts((b) => b.filter((x) => x.id !== id))
  const addBlackout = () => {
    if (newBo.label && newBo.from && newBo.to) {
      setBlackouts((b) => [...b, { ...newBo, id: Date.now() }])
      setNewBo({ label: '', from: '', to: '' })
      setShowBlackoutForm(false)
    }
  }
  const addRecipient = () => {
    const user = existingUsers.find((u) => u.id === newRec.userId)
    if (user) {
      setRecipients((r) => [
        ...r,
        { id: Date.now(), name: user.name, email: user.email },
      ])
      setNewRec({ userId: '' })
      setShowRecForm(false)
    }
  }

  const dayIdx = parseInt(mw.day.split('_')[1])
  const displayDay = t.days[dayIdx]
  const fromH = parseInt(mw.from)
  const toH = parseInt(mw.to)
  const dur = toH > fromH ? toH - fromH : toH + 24 - fromH
  const windowStr =
    displayDay + ', ' + mw.from + ' \u2013 ' + mw.to + ' ' + t.timezone

  const bgMap = {
    hotfix: 'border-red-300 bg-red-50',
    minor: 'border-blue-300 bg-blue-50',
    major: 'border-orange-300 bg-orange-50',
  }
  const innerBg = {
    hotfix: 'bg-red-100/70',
    minor: 'bg-blue-100/70',
    major: 'bg-orange-100/70',
  }
  const textAccent = {
    hotfix: 'text-red-700',
    minor: 'text-blue-700',
    major: 'text-orange-700',
  }
  const colorMap = {
    hotfix: 'destructive',
    minor: 'default',
    major: 'secondary',
  }
  const btnVariant = {
    hotfix: 'destructive',
    minor: 'default',
    major: 'outline',
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-zinc-50">
        <div className="bg-white border-b">
          <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                {t.breadcrumb}
              </p>
              <h1 className="text-xl font-semibold tracking-tight">
                {t.pageTitle}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              {showSaved && (
                <span className="text-sm text-green-600 font-medium animate-pulse">
                  {'✓ ' + t.saved}
                </span>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <FlaskConical className="h-3.5 w-3.5 mr-1.5" />
                    {t.test}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel className="flex items-center gap-1.5 text-xs">
                    <Globe className="h-3 w-3" />
                    {t.langLabel}
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => setLang('de')}
                    className={lang === 'de' ? 'bg-accent font-medium' : ''}
                  >
                    Deutsch
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setLang('en')}
                    className={lang === 'en' ? 'bg-accent font-medium' : ''}
                  >
                    English
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs">
                    {t.scenarioLabel}
                  </DropdownMenuLabel>
                  {scenarioKeys.map((key) => (
                    <DropdownMenuItem
                      key={key}
                      onClick={() => {
                        setDebugScenario(key)
                        setManualApproved(false)
                      }}
                      className={
                        debugScenario === key ? 'bg-accent font-medium' : ''
                      }
                    >
                      {scenarioLabels[key]}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button onClick={handleSave}>{t.save}</Button>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col gap-6">
          {/* UPDATE STATUS */}
          {!activeUpdate ? (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-900">{t.upToDate}</AlertTitle>
              <AlertDescription className="text-green-700">
                {t.upToDatePrefix}{' '}
                <code className="text-xs font-semibold">2.1.1</code>{' '}
                {' \u2013 '} {t.upToDateSuffix} {t.lastUpdateDate}
              </AlertDescription>
            </Alert>
          ) : (
            <Card className={'border-2 ' + bgMap[activeUpdate.type]}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Shield
                      className={
                        'h-5 w-5 mt-0.5 ' + textAccent[activeUpdate.type]
                      }
                    />
                    <div>
                      <CardTitle className="text-lg">{t.newVersion}</CardTitle>
                      <CardDescription
                        className={'mt-1 ' + textAccent[activeUpdate.type]}
                      >
                        {'JTL-Wawi '}
                        <code>{activeUpdate.from}</code>
                        {' \u2192 '}
                        <code className="font-bold">
                          {activeUpdate.version}
                        </code>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={colorMap[activeUpdate.type]}>
                    {typeLabel[activeUpdate.type]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className={'rounded-lg p-4 ' + innerBg[activeUpdate.type]}>
                  {activeUpdate.policy === 'auto' ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {t.plannedInstall}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground ml-6">
                        {activeUpdate.type === 'hotfix'
                          ? t.hotfixAutoMsg
                          : t.autoMsgPrefix + ' ' + windowStr + '.'}
                      </p>
                      <div className="flex items-center gap-2 ml-6">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                        </span>
                        <span className="text-xs text-green-700 font-medium">
                          {t.autoActive}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {t.manualRequired}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground ml-6">
                        {t.manualMsgPrefix + ' ' + windowStr + '.'}
                        {activeUpdate.type === 'hotfix'
                          ? ' ' + t.hotfixManualHint
                          : ''}
                      </p>
                      {!manualApproved ? (
                        <div className="ml-6">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant={btnVariant[activeUpdate.type]}>
                                {t.approveBtn}
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  {t.approveTitle}
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  {t.approveDescPrefix + ' '}
                                  <code className="font-semibold">
                                    {activeUpdate.version}
                                  </code>
                                  {' ' + t.approveDescSuffix}
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>
                                  {t.cancel}
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => setManualApproved(true)}
                                >
                                  {t.approveConfirm}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 ml-6">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-700 font-medium">
                            {t.approved}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* WARTUNGSFENSTER */}
          <Collapsible open={maintenanceOpen} onOpenChange={setMaintenanceOpen}>
            <Card>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer select-none">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <CardTitle>{t.maintenanceTitle}</CardTitle>
                    </div>
                    <ChevronDown
                      className={
                        'h-5 w-5 text-muted-foreground transition-transform duration-200 ' +
                        (maintenanceOpen ? 'rotate-0' : '-rotate-90')
                      }
                    />
                  </div>
                  <CardDescription>{t.maintenanceDesc}</CardDescription>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="space-y-6">
                  <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                    <div>
                      <p className="text-sm font-medium">{t.prefWindow}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t.prefWindowDesc}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Select
                        value={mw.day}
                        onValueChange={(v) => setMw((p) => ({ ...p, day: v }))}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {DE_DAYS.map((d, i) => (
                            <SelectItem key={d} value={d + '_' + i}>
                              {t.days[i]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <div className="flex items-center gap-2">
                        <Select
                          value={mw.from}
                          onValueChange={(v) =>
                            setMw((p) => ({ ...p, from: v }))
                          }
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {HOURS.map((h) => (
                              <SelectItem key={h} value={h}>
                                {h}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <span className="text-sm text-muted-foreground">
                          {t.to}
                        </span>
                        <Select
                          value={mw.to}
                          onValueChange={(v) => setMw((p) => ({ ...p, to: v }))}
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {HOURS.map((h) => (
                              <SelectItem key={h} value={h}>
                                {h}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <span className="text-xs text-muted-foreground">
                          {t.timezone}
                        </span>
                      </div>
                    </div>
                    {dur < 2 && (
                      <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>{t.windowTooShort}</AlertTitle>
                        <AlertDescription>
                          {t.windowTooShortDesc}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium">{t.blackouts}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t.blackoutsDesc}
                      </p>
                    </div>
                    <div className="space-y-2">
                      {blackouts.map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between rounded-lg border bg-background px-4 py-3"
                        >
                          <div>
                            <span className="text-sm font-medium">
                              {b.label}
                            </span>
                            <span className="text-xs text-muted-foreground ml-3">
                              {b.from + ' \u2192 ' + b.to}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => removeBlackout(b.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      {showBlackoutForm ? (
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 space-y-3">
                          <input
                            placeholder={t.blackoutPlaceholder}
                            value={newBo.label}
                            onChange={(e) =>
                              setNewBo((p) => ({ ...p, label: e.target.value }))
                            }
                            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="date"
                              value={newBo.from}
                              onChange={(e) =>
                                setNewBo((p) => ({
                                  ...p,
                                  from: e.target.value,
                                }))
                              }
                              className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            />
                            <span className="text-sm text-muted-foreground">
                              {t.to}
                            </span>
                            <input
                              type="date"
                              value={newBo.to}
                              onChange={(e) =>
                                setNewBo((p) => ({ ...p, to: e.target.value }))
                              }
                              className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" onClick={addBlackout}>
                              {t.add}
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setShowBlackoutForm(false)}
                            >
                              {t.cancel}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600"
                          onClick={() => setShowBlackoutForm(true)}
                        >
                          <Plus className="h-4 w-4 mr-1.5" />
                          {t.addBlackout}
                        </Button>
                      )}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium">{t.updateBehavior}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t.updateBehaviorDesc}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">
                              {t.hotfixes}{' '}
                              <span className="text-xs text-muted-foreground font-normal">
                                {t.hotfixExample}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {t.hotfixDesc}
                            </p>
                          </div>
                          <Select
                            value={updatePolicy.hotfix}
                            onValueChange={(v) =>
                              setUpdatePolicy((p) => ({ ...p, hotfix: v }))
                            }
                          >
                            <SelectTrigger className="w-44">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">
                                {t.automatic}
                              </SelectItem>
                              <SelectItem value="manual">
                                {t.manualApproval}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {updatePolicy.hotfix === 'manual' && (
                          <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                              {t.hotfixManualWarn}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                      <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">
                              {t.minorUpdates}{' '}
                              <span className="text-xs text-muted-foreground font-normal">
                                {t.minorExample}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {t.minorDesc}
                            </p>
                          </div>
                          <Select
                            value={updatePolicy.minor}
                            onValueChange={(v) =>
                              setUpdatePolicy((p) => ({ ...p, minor: v }))
                            }
                          >
                            <SelectTrigger className="w-44">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">
                                {t.automatic}
                              </SelectItem>
                              <SelectItem value="manual">
                                {t.manualApproval}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {updatePolicy.minor === 'manual' && (
                          <Alert>
                            <Lightbulb className="h-4 w-4" />
                            <AlertDescription>
                              {t.minorManualHint}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                      <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">
                              {t.majorUpdates}{' '}
                              <span className="text-xs text-muted-foreground font-normal">
                                {t.majorExample}
                              </span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {t.majorDesc}
                            </p>
                          </div>
                          <Select
                            value={updatePolicy.major}
                            onValueChange={(v) =>
                              setUpdatePolicy((p) => ({ ...p, major: v }))
                            }
                          >
                            <SelectTrigger className="w-44">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">
                                {t.automatic}
                              </SelectItem>
                              <SelectItem value="manual">
                                {t.manualApproval}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {updatePolicy.major === 'auto' && (
                          <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                              {t.majorAutoWarn}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          {/* BENACHRICHTIGUNGEN */}
          <Collapsible open={notifOpen} onOpenChange={setNotifOpen}>
            <Card>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer select-none">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-muted-foreground" />
                      <CardTitle>{t.notifTitle}</CardTitle>
                    </div>
                    <ChevronDown
                      className={
                        'h-5 w-5 text-muted-foreground transition-transform duration-200 ' +
                        (notifOpen ? 'rotate-0' : '-rotate-90')
                      }
                    />
                  </div>
                  <CardDescription>{t.notifDesc}</CardDescription>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium">{t.channels}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t.channelsDesc}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{t.email}</span>
                        </div>
                        <Switch
                          checked={notifChannels.email}
                          onCheckedChange={(v) => {
                            setNotifChannels((p) => ({ ...p, email: v }))
                            if (!v)
                              setEventStates(
                                Object.fromEntries(
                                  EVENT_KEYS.map((k) => [k, false]),
                                ),
                              )
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3 opacity-60">
                        <div className="flex items-center gap-3">
                          <Link className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">
                            {t.webhook}
                          </span>
                        </div>
                        <Badge variant="outline">{t.comingSoon}</Badge>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div
                    className={
                      !notifChannels.email
                        ? 'space-y-3 opacity-40 pointer-events-none'
                        : 'space-y-3'
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{t.eventsTitle}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {t.eventsDesc}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-4">
                        <span className="text-xs text-muted-foreground">
                          {allEnabled
                            ? t.allActive
                            : someEnabled
                              ? t.partiallyActive
                              : t.allDisabled}
                        </span>
                        <Switch
                          checked={allEnabled}
                          onCheckedChange={(v) =>
                            setEventStates(
                              Object.fromEntries(EVENT_KEYS.map((k) => [k, v])),
                            )
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      {EVENT_KEYS.map((key) => {
                        const ev = t.events[key]
                        const enabled = eventStates[key]
                        return (
                          <div
                            key={key}
                            className={
                              enabled
                                ? 'flex items-start justify-between rounded-lg border px-4 py-3 bg-background'
                                : 'flex items-start justify-between rounded-lg border px-4 py-3 bg-muted/30 opacity-50'
                            }
                          >
                            <div className="flex-1 mr-4">
                              <div className="flex items-center gap-1">
                                <p className="text-sm font-medium">
                                  {ev.label}
                                </p>
                                {ev.tooltip && (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <button className="text-muted-foreground hover:text-foreground">
                                        <HelpCircle className="h-3.5 w-3.5" />
                                      </button>
                                    </TooltipTrigger>
                                    <TooltipContent
                                      side="top"
                                      className="max-w-xs text-xs"
                                    >
                                      {ev.tooltip}
                                    </TooltipContent>
                                  </Tooltip>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                                {ev.desc}
                              </p>
                              {key === 'maintenance_scheduled' && enabled && (
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs text-muted-foreground">
                                    {t.leadTime}
                                  </span>
                                  <Select
                                    value={leadDays}
                                    onValueChange={setLeadDays}
                                  >
                                    <SelectTrigger className="w-24 h-7 text-xs">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="1">
                                        {t.day1}
                                      </SelectItem>
                                      <SelectItem value="3">
                                        {t.day3}
                                      </SelectItem>
                                      <SelectItem value="5">
                                        {t.day5}
                                      </SelectItem>
                                      <SelectItem value="7">
                                        {t.day7}
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              )}
                            </div>
                            <Switch
                              checked={enabled}
                              onCheckedChange={() => toggleEvent(key)}
                            />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium">{t.recipients}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t.recipientsDesc}
                      </p>
                    </div>
                    <div className="space-y-2">
                      {recipients.map((r) => (
                        <div
                          key={r.id}
                          className="flex items-center justify-between rounded-lg border bg-background px-4 py-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                              {r.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{r.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {r.email}
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() =>
                              setRecipients((rr) =>
                                rr.filter((x) => x.id !== r.id),
                              )
                            }
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      {showRecForm ? (
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 space-y-3">
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-1 block">
                              {t.selectEmployee}
                            </label>
                            <Select
                              value={newRec.userId}
                              onValueChange={(v) =>
                                setNewRec((p) => ({ ...p, userId: v }))
                              }
                            >
                              <SelectTrigger>
                                <SelectValue
                                  placeholder={t.selectPlaceholder}
                                />
                              </SelectTrigger>
                              <SelectContent>
                                {existingUsers
                                  .filter(
                                    (u) =>
                                      !recipients.some(
                                        (r) => r.email === u.email,
                                      ),
                                  )
                                  .map((u) => (
                                    <SelectItem key={u.id} value={u.id}>
                                      {u.name + ' (' + u.email + ')'}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={addRecipient}
                              disabled={!newRec.userId}
                            >
                              {t.add}
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setShowRecForm(false)
                                setNewRec({ userId: '' })
                              }}
                            >
                              {t.cancel}
                            </Button>
                          </div>
                          <Alert>
                            <UserPlus className="h-4 w-4" />
                            <AlertDescription>
                              {t.recipientHintPrefix + ' '}
                              <button className="font-medium text-primary hover:underline">
                                {t.recipientHintLink}
                              </button>
                              {' ' + t.recipientHintSuffix}
                            </AlertDescription>
                          </Alert>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600"
                          onClick={() => setShowRecForm(true)}
                        >
                          <Plus className="h-4 w-4 mr-1.5" />
                          {t.addRecipient}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          <p className="text-xs text-muted-foreground text-center pb-4">
            {t.footer}
          </p>
        </div>
      </div>
    </TooltipProvider>
  )
}
