// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/cloud-v2/capstones.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { ASSET } from "@/v3/lib/asset";
import { useRef, useState } from "react";
import { BadgeCheck, BarChart3, BookOpen, CircleAlert, CircleCheck, Clock, CloudUpload, Code2, Cpu, Database, FileText, GitPullRequest, Globe2, Headset, HeartPulse, Layers, LineChart, LockKeyhole, MessageSquareText, Network, Radio, Rocket, Route, ScanEye, Search, Shield, Target, TrendingUp, Users, Wrench, Zap, } from "@/v3/components/icons";
import { CtaCounsel, SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
/**
 * The capstone section of the five role-based Cloud & DevOps pages (client, 21 Dec 2026: "in the domain wise brochures
 * there is domain specialised projects, use that for the webpages for capstone / flagship projects ... make no mistake").
 * It takes the flagship section's place there, which showed FDE's six as a placeholder. Same dark stage and gliding tabs
 * as the flagship section (../fde-v4/flagship.tsx), but only what the brochure prints for a capstone: the problem, the
 * three things you build, what you can then show, the tools (./capstones-data.ts). No KPIs, sprints or use cases.
 * All four panels are in the HTML, one shown. From 1024px they share one grid cell, so the section never changes height.
 */
export const ICONS = {
    alert: CircleAlert,
    badge: BadgeCheck,
    bars: BarChart3,
    book: BookOpen,
    check: CircleCheck,
    clock: Clock,
    code: Code2,
    cpu: Cpu,
    database: Database,
    file: FileText,
    globe: Globe2,
    headset: Headset,
    health: HeartPulse,
    layers: Layers,
    line: LineChart,
    lock: LockKeyhole,
    message: MessageSquareText,
    network: Network,
    pr: GitPullRequest,
    radio: Radio,
    rocket: Rocket,
    route: Route,
    scan: ScanEye,
    search: Search,
    shield: Shield,
    target: Target,
    up: TrendingUp,
    upload: CloudUpload,
    users: Users,
    wrench: Wrench,
    zap: Zap,
};
/** the tool's real logo; AWS services carry the AWS mark. No logo: the name alone */
const LOGOS = [
    [/^Terraform/, "terraform"],
    [/^GitHub Actions/, "githubactions"],
    [/^Jenkins/, "jenkins"],
    [/^Docker/, "docker"],
    [/^Kubernetes/, "kubernetes"],
    [/^pytest/, "pytest"],
    [/^Selenium/, "selenium"],
    [/^Prometheus/, "prometheus"],
    [/^Grafana/, "grafana"],
    [/^Python/, "python"],
    [/^Linux/, "linux"],
    [/^Ansible/, "ansible"],
    [/^GitLab/, "gitlab"],
    [/^Azure/, "azure"],
    [/^Google Cloud/, "googlecloud"],
    [/^ELK/, "elasticstack"],
    [/^(AWS|EC2|S3|IAM|RDS|SNS|Lambda|CloudWatch|CloudFront|Alarms|ALB|ASG|API Gateway|DynamoDB|Logs Insights|Route 53|VPC|Security Groups)/, "aws"],
];
export const logoOf = (t) => LOGOS.find(([re]) => re.test(t))?.[1];
export function CloudCapstones({ set, program, programTitle }) {
    const [active, setActive] = useState(0);
    const tabs = useRef([]);
    const list = set.items;
    const onKey = (e) => {
        const n = list.length;
        const go = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
        if (go === undefined)
            return;
        e.preventDefault();
        const k = (go + n) % n;
        setActive(k);
        tabs.current[k]?.focus();
    };
    return (<section id="capstone-projects" aria-labelledby="capstones-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="capstones-title" tag="Capstone projects" title={set.title} lede={set.lede}/>

        <div role="tablist" aria-label="Capstone projects" className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {list.map((c, k) => {
            const Icon = ICONS[c.icon];
            const on = k === active;
            return (<button key={c.title} ref={(el) => {
                    tabs.current[k] = el;
                }} type="button" role="tab" id={`cv2cap-tab-${k}`} aria-selected={on} aria-controls={`cv2cap-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => setActive(k)} onKeyDown={onKey} className={cn("fv4f-tab cv2cap-tab flex items-center gap-3 rounded-[1.125rem] p-2.5 pr-3 text-left max-[23.4375rem]:gap-2 max-[23.4375rem]:pr-2", on ? "bg-[#fff]" : "shadow-[0_0_0_1px_rgb(255_255_255/0.09)] hover:bg-[rgb(255_255_255/0.04)]")}>
                <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] max-[22.4375rem]:hidden transition-colors duration-200", on ? "bg-[#1f4fe0] text-[#fff]" : "bg-[rgb(255_255_255/0.06)] text-[#a1a1a6]")}>
                  <Icon aria-hidden strokeWidth={1.8} className="size-5"/>
                </span>
                <span className={cn("min-w-0 text-[0.875rem] leading-tight font-semibold transition-colors duration-200", on ? "text-[#111114]" : "text-[#d2d2d7]")}>{c.short}</span>
              </button>);
        })}
        </div>

        <div className="mt-3 grid rounded-[2rem] bg-[#161617] p-3 shadow-[0_0_0_1px_rgb(255_255_255/0.07)] sm:p-4">
          {list.map((c, k) => {
            const on = k === active;
            return (<div key={c.title} id={`cv2cap-panel-${k}`} role="tabpanel" aria-labelledby={`cv2cap-tab-${k}`} inert={!on} data-on={on || undefined} className={cn("cv2cap-panel grid min-w-0 gap-3 [grid-area:1/1] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]", !on && "max-lg:hidden lg:invisible")}>
                <div className="flex min-w-0 flex-col p-3 sm:p-5">
                  {c.note ? <p className="mb-3 w-fit rounded-full bg-[rgb(110_139_255/0.16)] px-3 py-1 text-[0.8125rem] leading-snug font-medium text-[#a9bcff]">{c.note}</p> : null}
                  <h3 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-[#f5f5f7]">{c.title}</h3>
                  <p className="mt-4 text-[0.8125rem] font-semibold text-[#8fa6ff]">{set.labels?.problem ?? "The problem"}</p>
                  <p className="mt-1 max-w-[46ch] text-[1rem] leading-relaxed text-pretty text-[#c7c7cc]">{c.problem}</p>
                  <ul aria-label="Tools" className="flex flex-wrap gap-1.5 pt-5 lg:mt-auto">
                    {c.tools.map((t) => {
                    const logo = logoOf(t);
                    return (<li key={t} className={cn("inline-flex items-center gap-2 rounded-full bg-[rgb(255_255_255/0.07)] py-1 pr-3 text-[0.8125rem] leading-snug font-medium text-[#f5f5f7]", logo ? "pl-1" : "min-h-9 pl-3")}>
                          {logo ? (<span aria-hidden className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#fff]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={`${ASSET}/images/tools/${logo}.svg`} alt="" width={18} height={18} loading="lazy" decoding="async" className="size-[1.125rem] object-contain"/>
                            </span>) : null}
                          {t}
                        </li>);
                })}
                  </ul>
                </div>

                <div className="flex min-w-0 flex-col rounded-[1.5rem] bg-[#fff] p-5 sm:p-6">
                  <p className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-[#1d1d1f]">You build</p>
                  <ol className="cv2cap-steps relative mt-4 grid flex-1 content-around gap-4">
                    {c.build.map((b, j) => {
                    const Icon = ICONS[c.icons[j]];
                    return (<li key={b} className="relative flex items-center gap-3.5" style={{ "--k": j }}>
                          <span aria-hidden className="cv2cap-node relative isolate inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fff] text-[#1f4fe0] shadow-[0_0_0_1px_rgb(0_0_0/0.1)]">
                            <Icon aria-hidden strokeWidth={1.8} className="size-[1.125rem]"/>
                          </span>
                          <span className="min-w-0 text-[0.9375rem] leading-snug font-medium text-[#1d1d1f]">{b}</span>
                        </li>);
                })}
                  </ol>
                  <div className="cv2cap-show relative mt-5 overflow-hidden rounded-[1.125rem] bg-[#1f4fe0] p-4 text-[#fff] sm:px-5">
                    <p className="text-[0.8125rem] font-medium text-[#dbe4ff]">{set.labels?.show ?? "You show"}</p>
                    <p className="mt-0.5 text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-snug font-bold tracking-[-0.02em]">{c.show}</p>
                  </div>
                </div>
              </div>);
        })}
        </div>

        <div className="mt-6 flex justify-center">
          <CtaCounsel intent="brochure" program={program} programTitle={programTitle}>
            Download Brochure
          </CtaCounsel>
        </div>
      </div>
    </section>);
}
