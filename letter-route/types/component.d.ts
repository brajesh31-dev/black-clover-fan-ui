export type ControlId = "closed" | "from" | "to";
export type OutputId = "edges" | "map" | "nodes" | "path" | "status" | "summary";
export type ComponentSlug = "letter-route";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
