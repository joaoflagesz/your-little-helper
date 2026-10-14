import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/lancamentos")({ component: () => <AthlexStore initialCategory="Lançamentos" /> });
