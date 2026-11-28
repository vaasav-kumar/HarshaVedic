export const OPEN_ASSISTANT_EVENT = "harsha-vedic:open-assistant";

export function openAssistantWidget() {
  window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT_EVENT));
}
