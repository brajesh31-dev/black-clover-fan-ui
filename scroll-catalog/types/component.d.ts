export type ControlId = "clear" | "order" | "query" | "shelf";
export type OutputId = "detail" | "scrolls" | "status" | "summary";
export type ComponentSlug = "scroll-catalog";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
