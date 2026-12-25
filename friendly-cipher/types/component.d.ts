export type ControlId = "input" | "mode" | "reverse" | "save" | "shift";
export type OutputId = "output" | "status" | "summary";
export type ComponentSlug = "friendly-cipher";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
