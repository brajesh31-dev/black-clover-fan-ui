export type ControlId = "height" | "pairs" | "save";
export type OutputId = "arcs" | "fountain" | "status" | "summary";
export type ComponentSlug = "garden-fountain";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
