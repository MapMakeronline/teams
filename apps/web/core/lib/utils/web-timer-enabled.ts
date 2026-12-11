import { readRuntimeEnv } from '@/env-config';

/**
 * Whether the web app runs its own timer: its start/stop controls, its reminders and the locks that keep some actions
 * (creating a task, switching the workspace) off while a timer runs. On unless `NEXT_PUBLIC_WEB_TIMER` is `false`,
 * for a team that tracks time with the desktop app only: the web app then shows no timer and locks nothing, while the
 * members' timer statuses (who is working) still show.
 */
export function isWebTimerEnabled(): boolean {
	const runtimeFlag = readRuntimeEnv('NEXT_PUBLIC_WEB_TIMER') || process.env.NEXT_PUBLIC_WEB_TIMER;
	return runtimeFlag !== 'false';
}
