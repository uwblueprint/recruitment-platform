import fs from "fs";
import path from "path";
import Handlebars from "handlebars";

export type EmailContent = {
  subject: string;
  html: string;
};

const LOCAL_TEMPLATE_DIR = path.join(__dirname, "templates");
// Compiled code lives in build/emails; deployments also include the source templates.
const TEMPLATE_DIR = fs.existsSync(LOCAL_TEMPLATE_DIR)
  ? LOCAL_TEMPLATE_DIR
  : path.resolve(__dirname, "../../emails/templates");

const compiledTemplates = new Map<string, Handlebars.TemplateDelegate>();

/**
 * Load and compile the Handlebars template at templates/<name>.html,
 * caching the compiled template for reuse.
 */
const getTemplate = (name: string): Handlebars.TemplateDelegate => {
  const cached = compiledTemplates.get(name);
  if (cached) {
    return cached;
  }
  const source = fs.readFileSync(
    path.join(TEMPLATE_DIR, `${name}.html`),
    "utf-8",
  );
  const template = Handlebars.compile(source);
  compiledTemplates.set(name, template);
  return template;
};

export type StatusEmailContext = {
  firstName: string;
  position: string;
  term: string;
};

export type RejectionEmailContext = StatusEmailContext;
export type OfferEmailContext = StatusEmailContext;

export const buildRejectionEmail = (
  context: RejectionEmailContext,
): EmailContent => {
  return {
    subject: `Your UW Blueprint ${context.term} Application`,
    html: getTemplate("rejection")(context),
  };
};

export const buildOfferEmail = (context: OfferEmailContext): EmailContent => {
  return {
    subject: `Your UW Blueprint ${context.term} Offer`,
    html: getTemplate("offer")(context),
  };
};

export type ReviewAssignmentsEmailContext = StatusEmailContext & {
  applicants: string[];
  link: string;
};

export const buildReviewAssignmentsEmail = (
  context: ReviewAssignmentsEmailContext,
): EmailContent => {
  return {
    subject: `Your ${context.term} application reviews: ${context.position}`,
    html: getTemplate("reviewAssignments")(context),
  };
};

export type SelectionOpenEmailContext = StatusEmailContext & {
  selection: "interview" | "offer";
  link: string;
};

export const buildSelectionOpenEmail = (
  context: SelectionOpenEmailContext,
): EmailContent => {
  const selection = context.selection === "offer" ? "Offer" : "Interview";
  return {
    subject: `${selection} selection is open: ${context.position}, ${context.term}`,
    html: getTemplate("selectionOpen")({ ...context, selection }),
  };
};
