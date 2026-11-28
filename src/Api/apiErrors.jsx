export function showServerErrors(serverErrors, setError) {
  if (!serverErrors) {
    setError("root.server", {
      type: "server",
      message: "Произошла ошибка. Попробуйте ещё раз.",
    });

    return;
  }

  const allowedFields = ["username", "email", "password", "bio", "image"];

  let hasFieldError = false;

  Object.entries(serverErrors).forEach(([field, messages]) => {
    const message = Array.isArray(messages)
      ? messages.join(", ")
      : String(messages);

    if (allowedFields.includes(field)) {
      setError(field, {
        type: "server",
        message,
      });

      hasFieldError = true;
    }
  });

  if (!hasFieldError) {
    const message = Object.values(serverErrors).flat().join(", ");

    setError("root.server", {
      type: "server",
      message: message || "Не удалось выполнить запрос.",
    });
  }
}
