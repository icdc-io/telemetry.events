import EventDetailsCell, {
	type EventDetailsCellProps,
} from "./EventDetailsCell";

type EventDetailsColumnProps = {
	cells: EventDetailsCellProps[];
	className?: string;
};

const EventDetailsColumn = ({
	cells,
	className = "",
}: EventDetailsColumnProps) => (
	<div className={className}>
		{cells.map((cell) => (
			<EventDetailsCell key={cell.title} {...cell} />
		))}
	</div>
);

export default EventDetailsColumn;
