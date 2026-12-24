const OPEN_MESSAGE_ROUTE = /^\/(?:(?:inbox|archived|promotions|scheduled|sent|snoozed|spam|starred|trash)|(?:folders|labels)\/[^/]+)\/[^/]+\/?$/;

/** An open message pins its reply bar where the phone Compose button floats, so the button would cover Forward. */
export function isOpenMessageRoute(pathname: string): boolean {
	return OPEN_MESSAGE_ROUTE.test(pathname);
}
