import { useTranslation } from '../../../shared/i18n';
import { readable } from '../../../shared/format';
import type { LastCommand } from '../useCarCommand';

const CAUSES = ['NOT_CONNECTED', 'LICENSE_DEACTIVATED', 'PRIVACY_ACTIVATED', 'THEFT_ACTIVATED', 'REMOTE_ACCESS_DEACTIVATED', 'NOT_SUPPORTED'];
const MESSAGES = { sending: 'commandSending', done: 'commandDone', failed: 'commandFailed', unknown: 'commandUnknown', rejected: 'commandRejected', not_allowed: 'commandNotAllowed', not_shown: 'commandNotShown' };

/** Result of the last command. */
export function CommandMessage({ last, darkMode }: { last: LastCommand | null; darkMode: boolean }) {
  const { t } = useTranslation();
  const isProblem = last && !['sending', 'done'].includes(last.state);
  return (
    <p role="status" className={`text-sm mt-3 empty:hidden ${isProblem ? 'text-amber-500' : darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
      {last && t(`myCar.${MESSAGES[last.state]}`, { action: t(`myCar.${last.name}`) })}
      {last?.cause && ` ${t('myCar.commandCause', { cause: CAUSES.includes(last.cause) ? t(`myCar.causes.${last.cause}`) : readable(last.cause) })}`}
    </p>
  );
}
