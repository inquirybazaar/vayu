export function openQuotePopup() {
  window.dispatchEvent(new CustomEvent("eutair:open-quote-popup"));
}
