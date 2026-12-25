export type ControlId = "color" | "gap" | "n" | "save";
export type OutputId = "center" | "petals" | "rosette" | "status" | "summary";
export type ComponentSlug = "rosette-geometry";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
