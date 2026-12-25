export type ControlId = "a" | "b" | "save";
export type OutputId = "bars" | "status" | "summary" | "total";
export type ComponentSlug = "dice-distribution";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
