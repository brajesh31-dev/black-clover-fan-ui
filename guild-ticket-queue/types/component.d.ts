export type ControlId = "call" | "issue" | "name" | "priority" | "undo";
export type OutputId = "next" | "queue" | "status" | "summary";
export type ComponentSlug = "guild-ticket-queue";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
