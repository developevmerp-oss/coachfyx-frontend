export const OPEN_DEMO_POPUP_EVENT = "coachfyx:open-demo-popup";

export const openDemoPopup = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_DEMO_POPUP_EVENT));
  }
};

