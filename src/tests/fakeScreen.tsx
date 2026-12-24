/** Text rendered by FakeScreen (test-only, not user-facing). */
export const FAKE_SCREEN_TEXT = "fake remote screen";

/** Stand-in for a remote screen in router tests. */
export function FakeScreen() {
	return <p>{FAKE_SCREEN_TEXT}</p>;
}
