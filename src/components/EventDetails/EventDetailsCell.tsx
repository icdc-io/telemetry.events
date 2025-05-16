import { formatDateToLocale } from "@/utilities/formatDate";
import CopyButton from "container/CopyButton";
import { useTranslation } from "react-i18next";

export type EventDetailsCellProps = {
	title: string;
	value: string | number | undefined;
	isDate?: boolean;
	isLink?: boolean;
	withCopyButton?: boolean;
};

const EventDetailsCell = ({
	title,
	value,
	isDate,
	isLink,
	withCopyButton,
}: EventDetailsCellProps) => {
	const { t, i18n } = useTranslation();

	const renderValue = () => {
		if (!value) return <p className="mt-2 text-gray-500">—</p>;

		if (isDate) {
			return (
				<p className="mt-2 text-gray-500">
					{formatDateToLocale(String(value), i18n.language)}
				</p>
			);
		}

		if (isLink) {
			return (
				<a href={"/"} target="_blank" rel="noreferrer" className="mt-2">
					{String(value)}
				</a>
			);
		}

		return <p className="mt-2 text-gray-500">{String(value)}</p>;
	};

	return (
		<div className="mt-4">
			<h4>{t(title)}</h4>
			<div className="flex items-center gap-2">
				{renderValue()}
				{value && withCopyButton && (
					<div className="bg-gray-100 p-1 rounded-md flex items-center justify-center">
						<CopyButton content={String(value)} />
					</div>
				)}
			</div>
		</div>
	);
};

export default EventDetailsCell;
