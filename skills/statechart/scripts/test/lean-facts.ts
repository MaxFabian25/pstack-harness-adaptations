import type { Decl, Event, Goal, Step } from "../lean/ir.ts";

export const makeDecl = (name: string, overrides: Partial<Decl> = {}): Decl => ({
  name,
  userName: name,
  kind: "theorem",
  visible: true,
  isUserDef: false,
  module: "M",
  line: 1,
  doc: undefined,
  statement: "True",
  group: [name],
  uses: [],
  sorries: [],
  ...overrides,
});

export const goal = (id: number, overrides: Partial<Goal> = {}): Goal => ({
  id,
  tag: undefined,
  hyps: [],
  target: `P ${id}`,
  final: "assigned",
  closedBy: "proof",
  ...overrides,
});

export const step = (id: number, text: string, overrides: Partial<Step> = {}): Step => ({
  id,
  kind: "Lean.Parser.Tactic.tactic",
  text,
  span: { line: id + 1, column: 2, endLine: id + 1, endColumn: 2 + text.length },
  names: [],
  ...overrides,
});

export const ev = (stepId: number, fields: Partial<Omit<Event, "step">> = {}): Event => ({
  step: stepId,
  before: [],
  after: [],
  assigned: [],
  declared: [],
  reach: [],
  children: [],
  ...fields,
});
