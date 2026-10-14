import { createFileRoute } from "@tanstack/react-router";
import { AthlexStore } from "./index";
export const Route = createFileRoute("/roupas")({ component: () => <AthlexStore initialCategory="Vestuário" /> });
