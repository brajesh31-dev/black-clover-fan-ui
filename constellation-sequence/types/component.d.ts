export type ControlId = "reset" | "start";
export type OutputId = "choices" | "result" | "sample" | "status" | "summary";
export type ComponentSlug = "constellation-sequence";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
