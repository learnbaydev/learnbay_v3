"use client";
/**
 * Site-wide icon set: every icon on the site is animated (client rule, 2026-11-26).
 *
 * Import icons from here, never from "lucide-react-v1" directly. Same names and props as lucide.
 *  - Icons Animate UI ships (components/animate-ui/icons) play their own motion.
 *  - The rest are lucide icons that "draw in" (stroke path animation, the Animate UI default look).
 * Trigger: when the icon scrolls into view, again every few seconds while it stays on screen, and
 * whenever the pointer enters the card that holds it. Off screen they rest. Reduced motion: icons stay still.
 */
import * as React from "react";
import * as L from "lucide-react-v1";
import { ArrowDown as AArrowDown } from "@/v3/components/animate-ui/icons/arrow-down";
import { ArrowLeft as AArrowLeft } from "@/v3/components/animate-ui/icons/arrow-left";
import { ArrowRight as AArrowRight } from "@/v3/components/animate-ui/icons/arrow-right";
import { BadgeCheck as ABadgeCheck } from "@/v3/components/animate-ui/icons/badge-check";
import { ChartColumn as AChartColumn } from "@/v3/components/animate-ui/icons/chart-column";
import { ChartLine as AChartLine } from "@/v3/components/animate-ui/icons/chart-line";
import { Check as ACheck } from "@/v3/components/animate-ui/icons/check";
import { ChevronDown as AChevronDown } from "@/v3/components/animate-ui/icons/chevron-down";
import { ChevronLeft as AChevronLeft } from "@/v3/components/animate-ui/icons/chevron-left";
import { ChevronRight as AChevronRight } from "@/v3/components/animate-ui/icons/chevron-right";
import { ChevronUp as AChevronUp } from "@/v3/components/animate-ui/icons/chevron-up";
import { CircleCheck as ACircleCheck } from "@/v3/components/animate-ui/icons/circle-check";
import { CircleX as ACircleX } from "@/v3/components/animate-ui/icons/circle-x";
import { Clock3 as AClock3 } from "@/v3/components/animate-ui/icons/clock-3";
import { Clock as AClock } from "@/v3/components/animate-ui/icons/clock";
import { CloudUpload as ACloudUpload } from "@/v3/components/animate-ui/icons/cloud-upload";
import { Download as ADownload } from "@/v3/components/animate-ui/icons/download";
import { ExternalLink as AExternalLink } from "@/v3/components/animate-ui/icons/external-link";
import { GraduationCap as AGraduationCap } from "@/v3/components/animate-ui/icons/graduation-cap";
import { Hammer as AHammer } from "@/v3/components/animate-ui/icons/hammer";
import { Layers as ALayers } from "@/v3/components/animate-ui/icons/layers";
import { Mail as AMail } from "@/v3/components/animate-ui/icons/mail";
import { MapPin as AMapPin } from "@/v3/components/animate-ui/icons/map-pin";
import { Menu as AMenu } from "@/v3/components/animate-ui/icons/menu";
import { MessageCircle as AMessageCircle } from "@/v3/components/animate-ui/icons/message-circle";
import { MessageSquareText as AMessageSquareText } from "@/v3/components/animate-ui/icons/message-square-text";
import { PhoneCall as APhoneCall } from "@/v3/components/animate-ui/icons/phone-call";
import { Phone as APhone } from "@/v3/components/animate-ui/icons/phone";
import { Play as APlay } from "@/v3/components/animate-ui/icons/play";
import { Plus as APlus } from "@/v3/components/animate-ui/icons/plus";
import { Radio as ARadio } from "@/v3/components/animate-ui/icons/radio";
import { Route as ARoute } from "@/v3/components/animate-ui/icons/route";
import { Search as ASearch } from "@/v3/components/animate-ui/icons/search";
import { Sparkles as ASparkles } from "@/v3/components/animate-ui/icons/sparkles";
import { Star as AStar } from "@/v3/components/animate-ui/icons/star";
import { TrendingUp as ATrendingUp } from "@/v3/components/animate-ui/icons/trending-up";
import { UserRound as AUserRound } from "@/v3/components/animate-ui/icons/user-round";
import { Users as AUsers } from "@/v3/components/animate-ui/icons/users";
import { X as AX } from "@/v3/components/animate-ui/icons/x";
/* ------------------------------------------------------------------ trigger */
const HOST = "a, button, summary, label, li, figure, article, [data-icon-host]";
const PLAY_MS = 1300;
/** while an icon is on screen it replays on its own every LOOP_MS (+ a random offset so a row of icons doesn't pulse in sync) */
const LOOP_MS = 5200;
// one shared observer for every icon on the page; tracks visibility continuously
const viewCallbacks = new Map();
let observer = null;
function observe(el, cb) {
    if (!observer) {
        observer = new IntersectionObserver((entries) => {
            for (const e of entries)
                viewCallbacks.get(e.target)?.(e.isIntersecting);
        }, { rootMargin: "0px 0px -6% 0px" });
    }
    viewCallbacks.set(el, cb);
    observer.observe(el);
    return () => {
        viewCallbacks.delete(el);
        observer?.unobserve(el);
    };
}
/** the card the icon lives in: a link/button/list item, else the nearest rounded box a few levels up */
function hostOf(el) {
    const semantic = el.closest(HOST);
    if (semantic)
        return semantic;
    let node = el.parentElement;
    for (let i = 0; node && i < 6; i++, node = node.parentElement) {
        if (/rounded-\[?(1|2|3)|rounded-(2xl|3xl)|v9-card|v9-panel/.test(node.className?.toString() ?? ""))
            return node;
    }
    return el.parentElement;
}
/** true while the icon should play: on first view, every few seconds while visible, and on hover of its card */
function useIconPlay(ref, loopOnView = true) {
    const [on, setOn] = React.useState(false);
    React.useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        let raf = 0;
        let timer = 0;
        let loop = 0;
        const play = () => {
            setOn(false);
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => setOn(true));
            clearTimeout(timer);
            timer = window.setTimeout(() => setOn(false), PLAY_MS);
        };
        // control icons (menu, close, chevrons, plus) only react to hover: playing them on view would
        // morph a hamburger into an X on page load
        const stop = loopOnView
            ? observe(el, (visible) => {
                clearInterval(loop);
                if (!visible)
                    return;
                play();
                loop = window.setInterval(play, LOOP_MS + Math.random() * 2400);
            })
            : () => { };
        const host = hostOf(el);
        host?.addEventListener("pointerenter", play);
        return () => {
            stop();
            host?.removeEventListener("pointerenter", play);
            cancelAnimationFrame(raf);
            clearTimeout(timer);
            clearInterval(loop);
        };
    }, [ref, loopOnView]);
    return on;
}
const px = (size) => (typeof size === "number" ? size : size ? parseFloat(String(size)) || 24 : 24);
/** wraps an Animate UI icon so it takes lucide props and plays on view/hover */
function fromAnimateUi(Anim, name, loopOnView = true) {
    function Icon({ size, ...props }) {
        const ref = React.useRef(null);
        const on = useIconPlay(ref, loopOnView);
        return <Anim ref={ref} animate={on} size={px(size)} {...props}/>;
    }
    Icon.displayName = name;
    return Icon;
}
/** a lucide icon whose strokes draw in on view/hover (CSS: .v9-draw in v9.css) */
function drawn(Base, name) {
    function Icon({ className, ...props }) {
        const ref = React.useRef(null);
        React.useEffect(() => {
            const svg = ref.current;
            if (!svg)
                return;
            svg.querySelectorAll("path, line, polyline, polygon, circle, rect, ellipse").forEach((s) => s.setAttribute("pathLength", "1"));
            svg.setAttribute("data-ready", "");
        }, []);
        const on = useIconPlay(ref);
        return <Base ref={ref} data-draw={on ? "on" : undefined} className={className ? `v9-draw ${className}` : "v9-draw"} {...props}/>;
    }
    Icon.displayName = name;
    return Icon;
}
/* ------------------------------------------------------------------ Animate UI motion */
// Control icons (menu, close, chevrons, plus) change meaning when they morph (a hamburger turning into
// an X), so they never play on their own: hover only.
const CONTROL = false;
export const ArrowDown = fromAnimateUi(AArrowDown, "ArrowDown");
export const ArrowLeft = fromAnimateUi(AArrowLeft, "ArrowLeft");
export const ArrowRight = fromAnimateUi(AArrowRight, "ArrowRight");
export const BadgeCheck = fromAnimateUi(ABadgeCheck, "BadgeCheck");
export const BarChart3 = fromAnimateUi(AChartColumn, "BarChart3");
export const LineChart = fromAnimateUi(AChartLine, "LineChart");
export const Check = fromAnimateUi(ACheck, "Check");
export const CheckIcon = Check;
export const ChevronDown = fromAnimateUi(AChevronDown, "ChevronDown", CONTROL);
export const ChevronDownIcon = ChevronDown;
export const ChevronLeft = fromAnimateUi(AChevronLeft, "ChevronLeft", CONTROL);
export const ChevronRight = fromAnimateUi(AChevronRight, "ChevronRight", CONTROL);
export const ChevronUp = fromAnimateUi(AChevronUp, "ChevronUp", CONTROL);
export const ChevronUpIcon = ChevronUp;
export const CircleCheck = fromAnimateUi(ACircleCheck, "CircleCheck");
export const CheckCircle2 = CircleCheck;
export const CircleX = fromAnimateUi(ACircleX, "CircleX", CONTROL);
export const Clock3 = fromAnimateUi(AClock3, "Clock3");
export const Clock = fromAnimateUi(AClock, "Clock");
export const CloudUpload = fromAnimateUi(ACloudUpload, "CloudUpload");
export const Download = fromAnimateUi(ADownload, "Download");
export const ExternalLink = fromAnimateUi(AExternalLink, "ExternalLink");
export const GraduationCap = fromAnimateUi(AGraduationCap, "GraduationCap");
export const Hammer = fromAnimateUi(AHammer, "Hammer");
export const Layers = fromAnimateUi(ALayers, "Layers");
export const Mail = fromAnimateUi(AMail, "Mail");
export const MapPin = fromAnimateUi(AMapPin, "MapPin");
export const Menu = fromAnimateUi(AMenu, "Menu", CONTROL);
export const MessageCircle = fromAnimateUi(AMessageCircle, "MessageCircle");
export const MessageSquareText = fromAnimateUi(AMessageSquareText, "MessageSquareText");
export const PhoneCall = fromAnimateUi(APhoneCall, "PhoneCall");
export const Phone = fromAnimateUi(APhone, "Phone");
export const Play = fromAnimateUi(APlay, "Play");
export const Plus = fromAnimateUi(APlus, "Plus", CONTROL);
export const Radio = fromAnimateUi(ARadio, "Radio");
export const Route = fromAnimateUi(ARoute, "Route");
export const Search = fromAnimateUi(ASearch, "Search");
export const Sparkles = fromAnimateUi(ASparkles, "Sparkles");
export const Star = fromAnimateUi(AStar, "Star");
export const TrendingUp = fromAnimateUi(ATrendingUp, "TrendingUp");
export const UserRound = fromAnimateUi(AUserRound, "UserRound");
export const Users = fromAnimateUi(AUsers, "Users");
export const X = fromAnimateUi(AX, "X", CONTROL);
export const XIcon = X;
/** the same X as a status mark ("skip it if", "not included"), not a close button: it plays on view like Check */
export const XMark = fromAnimateUi(AX, "XMark");
/* ------------------------------------------------------------------ draw-in motion */
export const ArrowUpRight = drawn(L.ArrowUpRight, "ArrowUpRight");
export const AudioLines = drawn(L.AudioLines, "AudioLines");
export const Award = drawn(L.Award, "Award");
export const BookOpen = drawn(L.BookOpen, "BookOpen");
export const BrainCircuit = drawn(L.BrainCircuit, "BrainCircuit");
export const Bot = drawn(L.Bot, "Bot");
export const Briefcase = drawn(L.Briefcase, "Briefcase");
export const Building2 = drawn(L.Building2, "Building2");
export const CalendarCheck = drawn(L.CalendarCheck, "CalendarCheck");
export const CalendarClock = drawn(L.CalendarClock, "CalendarClock");
export const CalendarDays = drawn(L.CalendarDays, "CalendarDays");
export const CircleAlert = drawn(L.CircleAlert, "CircleAlert");
export const PlayCircle = drawn(L.CirclePlay, "PlayCircle");
export const Cloud = drawn(L.Cloud, "Cloud");
export const Code2 = drawn(L.CodeXml, "Code2");
export const Cpu = drawn(L.Cpu, "Cpu");
export const CreditCard = drawn(L.CreditCard, "CreditCard");
export const Database = drawn(L.Database, "Database");
export const Globe2 = drawn(L.Earth, "Globe2");
export const FileText = drawn(L.FileText, "FileText");
export const FlaskConical = drawn(L.FlaskConical, "FlaskConical");
export const GitCommitHorizontal = drawn(L.GitCommitHorizontal, "GitCommitHorizontal");
export const GitPullRequest = drawn(L.GitPullRequest, "GitPullRequest");
export const GitPullRequestArrow = drawn(L.GitPullRequestArrow, "GitPullRequestArrow");
export const Headset = drawn(L.Headset, "Headset");
export const HeartPulse = drawn(L.HeartPulse, "HeartPulse");
export const IndianRupee = drawn(L.IndianRupee, "IndianRupee");
export const LockKeyhole = drawn(L.LockKeyhole, "LockKeyhole");
const InfinityIcon = drawn(L.Infinity, "Infinity");
export { InfinityIcon as Infinity };
export const Megaphone = drawn(L.Megaphone, "Megaphone");
export const MessagesSquare = drawn(L.MessagesSquare, "MessagesSquare");
export const MonitorPlay = drawn(L.MonitorPlay, "MonitorPlay");
// FDE V3 highlights play/pause control (7 Dec 2026)
export const Pause = drawn(L.Pause, "Pause");
export const Network = drawn(L.Network, "Network");
export const Quote = drawn(L.Quote, "Quote");
export const Rocket = drawn(L.Rocket, "Rocket");
export const ScanEye = drawn(L.ScanEye, "ScanEye");
export const ScanText = drawn(L.ScanText, "ScanText");
export const Shield = drawn(L.Shield, "Shield");
export const Target = drawn(L.Target, "Target");
export const TrendingDown = drawn(L.TrendingDown, "TrendingDown");
export const Trophy = drawn(L.Trophy, "Trophy");
export const Video = drawn(L.Video, "Video");
export const Captions = drawn(L.Captions, "Captions");
export const Maximize = drawn(L.Maximize, "Maximize");
export const Volume2 = drawn(L.Volume2, "Volume2");
export const Table2 = drawn(L.Table2, "Table2");
export const Mic = drawn(L.Mic, "Mic");
export const Wallet = drawn(L.Wallet, "Wallet");
export const Wrench = drawn(L.Wrench, "Wrench");
export const Zap = drawn(L.Zap, "Zap");
/* ------------------------------------------------------------------ functional, kept still */
// The busy spinner already rotates; a second animation on it would read as a glitch.
export const LoaderCircle = L.LoaderCircle;
