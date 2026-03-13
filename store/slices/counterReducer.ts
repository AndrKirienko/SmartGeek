export const CountActionType = {
  INCREMENT: "INCREMENT",
  DECREMENT: "DECREMENT",
} as const;

export const countReducer = (
  state = { count: 0 },
  action: { type: keyof typeof CountActionType }
) => {
  switch (action.type) {
    case CountActionType.INCREMENT:
      return { count: state.count + 1 };
    case CountActionType.DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
};
