export type ControlId = "duration" | "pause" | "reset" | "start";
export type OutputId = "clock" | "lower" | "status" | "summary" | "upper";
export type ComponentSlug = "hourglass-clock";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
