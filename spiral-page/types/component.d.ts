export type ControlId = "radius" | "save" | "turns";
export type OutputId = "curve" | "length" | "spiral" | "status" | "summary";
export type ComponentSlug = "spiral-page";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
