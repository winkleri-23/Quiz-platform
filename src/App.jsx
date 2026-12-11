import { useEffect, useState, useCallback } from "react";
import CategoryHub from "./CategoryHub.jsx";
import FlashcardsPage from "./FlashcardsPage.jsx";
import GuestCategory from "./GuestCategory.jsx";
import GuestAuthScansQuiz from "./GuestAuthScansQuiz.jsx";
import DiagnosticsCategory from "./DiagnosticsCategory.jsx";
import CisspCategory from "./CisspCategory.jsx";
import CisspDomainTopics from "./CisspDomainTopics.jsx";
import ArticleQuizCategory from "./ArticleQuizCategory.jsx";
import ToolsCategory from "./ToolsCategory.jsx";
import SubnetCalculator from "./SubnetCalculator.jsx";
import SpoofCheckTool from "./SpoofCheckTool.jsx";
import LinuxSandbox from "./LinuxSandbox.jsx";
import RiskCalculator from "./RiskCalculator.jsx";
import UrlTraceTool from "./UrlTraceTool.jsx";
import VibeCodingChallenge from "./VibeCodingChallenge.jsx";
import PkiSandbox from "./PkiSandbox.jsx";
import DiffieHellman from "./DiffieHellman.jsx";
import AlertTriage from "./AlertTriage.jsx";
import PrivilegeCreep from "./PrivilegeCreep.jsx";
import ControlsClassifier from "./ControlsClassifier.jsx";
import PortScanner from "./PortScanner.jsx";
import SecureAgentSandbox from "./SecureAgentSandbox.jsx";
import PhishingSimulator from "./PhishingSimulator.jsx";
import FakeInterviewSimulator from "./FakeInterviewSimulator.jsx";
import PathFinder from "./PathFinder.jsx";
import DirectionFinder from "./DirectionFinder.jsx";
import CisspDomain1 from "./CisspDomain1.jsx";
import ThreeStatesOfData from "./ThreeStatesOfData.jsx";
import RecoveryMetricsQuiz from "./RecoveryMetricsQuiz.jsx";
import WifiSecurityQuiz from "./WifiSecurityQuiz.jsx";
import NetworkAttacksQuiz from "./NetworkAttacksQuiz.jsx";
import BackupStrategiesQuiz from "./BackupStrategiesQuiz.jsx";
import ContainersVsVMsQuiz from "./ContainersVsVMsQuiz.jsx";
import EmailAuthQuiz from "./EmailAuthQuiz.jsx";
import SiemQuiz from "./SiemQuiz.jsx";
import IdentityLifecycleQuiz from "./IdentityLifecycleQuiz.jsx";
import PortsQuiz from "./PortsQuiz.jsx";
import PamQuiz from "./PamQuiz.jsx";
import CCReadiness from "./CCReadiness.jsx";
import CCPlanQuiz from "./CCPlanQuiz.jsx";
import CCFlashcardsPage from "./CCFlashcardsPage.jsx";
import { PLAN_TOKEN, FREE_TOKEN, FREE_QUIZ_IDS } from "./ccPlanQuizzes.js";

// Path-based routing. Works with Vercel rewrites for SPA fallback,
// and per-route static HTML files so social crawlers see per-route OG meta.
//
// HUB + CATEGORY PAGES
//   "/"                     → CategoryHub
//   "/diagnostics"          → DiagnosticsCategory (Study Path + Direction)
//   "/cissp"                → CisspCategory (8 domain cards + all-mixed)
//   "/cissp/domain-N"       → CisspDomainTopics for domain N (mixed quiz + article quizzes)
//   "/articles"             → ArticleQuizCategory (all article quizzes)
//
// INDIVIDUAL QUIZZES (unchanged URLs — shareable links keep working)
//   "/path"                              → PathFinder
//   "/direction"                         → DirectionFinder
//   "/cc-readiness"                      → CCReadiness (public lead magnet, offers on results)
//   "/cc-readiness/start"                → CCReadiness buyer mode (Day 1 baseline, no offers)
//   "/cissp/domain-1/mixed"              → CisspDomain1 (mixed Domain 1 knowledge quiz)
//   "/article/three-states-of-data"      → ThreeStatesOfData
//   "/article/recovery-metrics"          → RecoveryMetricsQuiz
//   "/article/wifi-security"             → WifiSecurityQuiz
//
// BACKWARD COMPAT
//   Old "/cissp/domain-1" was the D1 mixed quiz. It's now the D1 topic page.
//   Anyone landing there sees a page with a big "Domain 1 Mixed" card — one
//   click and they're in the same quiz. No hard 404, no redirect needed.
export default function App() {
  const getRoute = useCallback(() => {
    return window.location.pathname.replace(/^\//, "").replace(/\/$/, "");
  }, []);

  const [route, setRoute] = useState(getRoute());

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#/")) {
      const newPath = hash.replace(/^#/, "");
      window.history.replaceState(null, "", newPath);
      setRoute(getRoute());
    }
  }, [getRoute]);

  useEffect(() => {
    const onPop = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [getRoute]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      if (a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (href !== window.location.pathname) {
        window.history.pushState(null, "", href);
        setRoute(getRoute());
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [getRoute]);

  // Category pages
  if (route === "diagnostics") return <DiagnosticsCategory />;
  if (route === "cissp") return <CisspCategory />;
  if (route === "articles") return <ArticleQuizCategory />;
  if (route === "tools") return <ToolsCategory />;
  if (route === "flashcards") return <FlashcardsPage />;
  if (route === "guest") return <GuestCategory />;
  if (route === "guest/auth-scans") return <GuestAuthScansQuiz />;
  if (route === "tools/subnet-calculator") return <SubnetCalculator />;
  if (route === "tools/spoof-check") return <SpoofCheckTool />;
  if (route === "tools/linux-sandbox") return <LinuxSandbox />;
  if (route === "tools/risk-calculator") return <RiskCalculator />;
  if (route === "tools/url-trace") return <UrlTraceTool />;
  if (route === "tools/vibe-coding-challenge") return <VibeCodingChallenge />;
  if (route === "tools/pki-sandbox") return <PkiSandbox />;
  if (route === "tools/diffie-hellman") return <DiffieHellman />;
  if (route === "tools/alert-triage") return <AlertTriage />;
  if (route === "tools/privilege-creep") return <PrivilegeCreep />;
  if (route === "tools/controls-classifier") return <ControlsClassifier />;
  if (route === "tools/port-scanner") return <PortScanner />;
  if (route === "tools/secure-agent-sandbox") return <SecureAgentSandbox />;
  if (route === "tools/phishing-simulator") return <PhishingSimulator />;
  if (route === "tools/fake-interview") return <FakeInterviewSimulator />;

  // CISSP domain topic pages
  const domainMatch = route.match(/^cissp\/domain-([1-8])$/);
  if (domainMatch) return <CisspDomainTopics domainNumber={parseInt(domainMatch[1], 10)} />;

  // Individual quiz pages
  if (route === "path") return <PathFinder />;
  if (route === "direction") return <DirectionFinder />;
  if (route === "cc-readiness") return <CCReadiness mode="public" />;
  if (route === "cc-readiness/start") return <CCReadiness mode="buyer" />;

  // 30-Day CC plan quizzes: unlisted, reached only from links inside the paid plan
  const planMatch = route.match(/^cc\/([a-z0-9]+)\/([a-z0-9-]+)$/);
  if (planMatch && planMatch[2] === "flashcards" && planMatch[1] === PLAN_TOKEN) return <CCFlashcardsPage />;
  if (planMatch && planMatch[2] === "flashcards" && planMatch[1] === FREE_TOKEN) return <CCFlashcardsPage free />;
  if (planMatch && planMatch[1] === PLAN_TOKEN) return <CCPlanQuiz quizId={planMatch[2]} />;
  if (planMatch && planMatch[1] === FREE_TOKEN && FREE_QUIZ_IDS.includes(planMatch[2])) return <CCPlanQuiz quizId={planMatch[2]} free />;
  if (route === "cissp/domain-1/mixed") return <CisspDomain1 />;
  if (route === "article/three-states-of-data") return <ThreeStatesOfData />;
  if (route === "article/recovery-metrics") return <RecoveryMetricsQuiz />;
  if (route === "article/wifi-security") return <WifiSecurityQuiz />;
  if (route === "article/network-attacks") return <NetworkAttacksQuiz />;
  if (route === "article/backup-strategies") return <BackupStrategiesQuiz />;
  if (route === "article/containers-vs-vms") return <ContainersVsVMsQuiz />;
  if (route === "article/email-authentication") return <EmailAuthQuiz />;
  if (route === "article/siem") return <SiemQuiz />;
  if (route === "article/identity-lifecycle") return <IdentityLifecycleQuiz />;
  if (route === "article/ports") return <PortsQuiz />;
  if (route === "article/privileged-access-management") return <PamQuiz />;

  return <CategoryHub />;
}
