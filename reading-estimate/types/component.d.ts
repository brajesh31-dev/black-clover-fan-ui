export type ControlId = "done" | "pages" | "rate" | "reset";
export type OutputId = "estimate" | "page-label" | "progress" | "status" | "summary";
export type ComponentSlug = "reading-estimate";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
