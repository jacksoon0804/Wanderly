export const toastMessages = {
  placeAdded: (name: string) =>
    `Lovely choice! ${name} is on your day. Visit My Plan anytime to shuffle your stops.`,
  placeRemoved:
    'That stop is off your list now. Changed your mind? Tap Undo and we will bring it right back.',
  removedFromPlan:
    'We removed it from your plan. It is still here whenever you want to add it again.',
  sharePlanSoon:
    'Your day looks wonderful. Sharing your plan is on the way, and we cannot wait for you to show it off.',
  placeShared: (name: string) =>
    `${name} is ready to shine. Sharing this spot is coming soon.`,
  placeSaved: (name: string) =>
    `${name} is tucked away for later. Find it anytime you are ready to plan.`,
  placeUnsaved: (name: string) =>
    `We removed ${name} from your saved list. You can bookmark it again anytime.`,
};
