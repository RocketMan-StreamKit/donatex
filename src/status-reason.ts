/** Localized string used in `status.Update({ message })`. */
export type StatusReason = { en: string; ru: string; uk: string };

/**
 * Localized status-bar reasons for the Donatex addon (hover of the status icon).
 * Must never contain tokens, secrets or stack traces.
 */
export const STATUS_REASONS = {
  /** WebSocket could not be opened or the handshake failed. */
  connectFailed: {
    en: 'Could not connect to Donatex. Check your network and the addon settings; retrying automatically',
    ru: 'Не удалось подключиться к Donatex. Проверьте сеть и настройки аддона; повторим автоматически',
    uk: 'Не вдалося підключитися до Donatex. Перевірте мережу та налаштування аддона; повторимо автоматично',
  },
  /** The server answered with an error (bad overlay/token). */
  serverError: {
    en: 'Donatex reported an error. Check the key or link in the addon settings',
    ru: 'Donatex вернул ошибку. Проверьте ключ или ссылку в настройках аддона',
    uk: 'Donatex повернув помилку. Перевірте ключ або посилання в налаштуваннях аддона',
  },
  /** No messages or pongs for too long. */
  timeout: {
    en: 'Donatex is not responding (timeout). Reconnecting',
    ru: 'Donatex не отвечает (таймаут). Переподключение',
    uk: 'Donatex не відповідає (тайм-аут). Перепідключення',
  },
  /** Connection was closed by the server or network. */
  closed: {
    en: 'Connection to Donatex was closed. Reconnecting',
    ru: 'Соединение с Donatex закрыто. Переподключение',
    uk: "З'єднання з Donatex закрито. Перепідключення",
  },
  /** API key is not set. */
  notConfigured: {
    en: 'Not authorized. Enter the API key in the addon settings',
    ru: 'Не авторизован. Укажите API-ключ в настройках аддона',
    uk: 'Не авторизовано. Вкажіть API-ключ у налаштуваннях аддона',
  },
} satisfies Record<string, StatusReason>;
