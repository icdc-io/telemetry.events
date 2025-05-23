export const formatDateToLocale = (timeUnixNano: string, lang: string) => {
	const milliseconds = Number(timeUnixNano) / 1000000;
	const date = new Date(milliseconds);

	const offsetHours = -date.getTimezoneOffset() / 60;
	const offsetString = `UTC${offsetHours >= 0 ? "+" : ""}${offsetHours}`;

	return `${date.toLocaleString(lang === "ru" ? "ru-RU" : "en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
	})} (${offsetString})`;
};

export const getDifferentHours = (timeUnixNano: string) => {
	const milliseconds = Number(timeUnixNano) / 1_000_000;
	const date = new Date(milliseconds);
	const now = new Date();
	const diffMs = now.getTime() - date.getTime();
	const diffMinutes = Math.floor(diffMs / (1000 * 60));
	const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
	return { diffSec: diffMs / 1000, diffMinutes, diffHours };
};

export const formatDateToDateRange = (
	timeUnixNano: string,
	lang: string,
): string => {
	const { diffSec, diffMinutes, diffHours } = getDifferentHours(timeUnixNano);

	if (diffHours >= 24) return formatDateToLocale(timeUnixNano, lang);

	const rtf = new Intl.RelativeTimeFormat(lang, {
		style: "long",
	});

	if (diffHours >= 1) {
		return rtf.format(-diffHours, "hours");
	}

	if (diffMinutes >= 1) {
		return rtf.format(-diffMinutes, "minutes");
	}

	return "lessThan1MinuteAgo";
};

export const getFormattedDate = (date: Date | null, defaultValue: string) => {
	return date ? date.toISOString() : defaultValue;
};
