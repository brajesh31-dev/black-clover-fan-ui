export type ControlId = "assign" | "duty" | "member";
export type OutputId = "members" | "status" | "summary";
export type ComponentSlug = "team-capacity";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
