const taskMiddleware = () => (next) => (action) => {
  console.log("Middleware Action:", action.type);

  return next(action);
};

export default taskMiddleware;