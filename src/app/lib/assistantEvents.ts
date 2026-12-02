export const OPEN_ASSISTANT_EVENT = "harsha-vedic:open-assistant";

export type OpenAssistantDetail = {
  source?: string;
};

export function openAssistantWidget(source = "cta") {
  window.dispatchEvent(
    new CustomEvent<OpenAssistantDetail>(OPEN_ASSISTANT_EVENT, {
      detail: { source },
    }),
  );
}
