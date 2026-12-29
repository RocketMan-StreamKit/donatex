import { DonatexSignalRClient, ConnectionState } from './signalr-client';
import { notifyConnectionStatus } from './status-notify';
import { STATUS_REASONS, type StatusReason } from './status-reason';

const socketClient = new DonatexSignalRClient();

/**
 * Mirrors the socket connection state into the status bar, including the failure reason.
 * @param state New connection state.
 * @param reason Localized reason for errors and reconnects; cleared on `online`/`connecting` without one.
 * @example onConnectionState('error', STATUS_REASONS.timeout);
 */
const onConnectionState = (state: ConnectionState, reason?: StatusReason) => {
  switch (state) {
    case 'online':
      status.Update({ current: 'online', message: undefined });
      notifyConnectionStatus('online');
      break;
    case 'error':
      status.Update({ current: 'error', message: reason });
      notifyConnectionStatus('error');
      break;
    case 'connecting':
      status.Update({ current: 'connecting', message: undefined });
      break;
    case 'offline':
      status.Update({ current: 'offline', message: reason });
      notifyConnectionStatus('offline');
      break;
  }
};

socketClient.setOnStateChange(onConnectionState);

let regenerateSeq = 0;

export const RegenerateConfig = () => {
  const seq = ++regenerateSeq;
  api.config.getParams().then(async params => {
    if (seq !== regenerateSeq) return;

    const accessToken =
      typeof params.access_token === 'string' ? params.access_token.trim() : '';

    if (accessToken) {
      void socketClient.start(accessToken);
    } else {
      socketClient.stop();
      status.Update({
        current: 'offline',
        message: STATUS_REASONS.notConfigured,
      });
    }

    const fields: Parameters<typeof GenerateConfig>[0] = [];

    fields.push({
      key: 'access_token',
      type: 'hidden',
      default: '',
      editor: {
        label: {
          en: 'API Key',
          ru: 'API ключ',
          uk: 'API ключ',
        },
        description: {
          en: 'Enter your Donatex API key from donatex.gg/streamer/settings',
          ru: 'Введите ваш API ключ Donatex из donatex.gg/streamer/settings',
          uk: 'Введіть ваш API ключ Donatex з donatex.gg/streamer/settings',
        },
      },
    });

    if (!accessToken) {
      fields.push({
        key: 'api_key_notice',
        type: 'info',
        editor: {
          label: {
            en: 'Connect to Donatex',
            ru: 'Подключение к Donatex',
            uk: "Під'єднання до Donatex",
          },
          description: {
            en: 'Go to donatex.gg/streamer/settings, copy your API key and paste it above.',
            ru: 'Перейдите на donatex.gg/streamer/settings, скопируйте API ключ и вставьте его выше.',
            uk: 'Перейдіть на donatex.gg/streamer/settings, скопіюйте API ключ та вставте його вище.',
          },
        },
      });

      fields.push({
        type: 'button',
        key: 'open_donatex_profile',
        event: 'donatexOpenProfile',
        editor: {
          label: {
            en: 'Get API key',
            ru: 'Получить API ключ',
            uk: 'Отримати API ключ',
          },
        },
      });
    }

    GenerateConfig(fields);
  });
};

events.On('donatexOpenProfile', () => {
  api.openUrl('https://donatex.gg/streamer/settings');
});

RegenerateConfig();

events.On('onParamsUpdated', () => {
  RegenerateConfig();
});
