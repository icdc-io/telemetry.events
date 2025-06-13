import { SortDirection } from "@/constants/initialData";

type QueryParamsType = {
	pageLimit: number;
	pageOffset: number;
	search: string;
	from: string | null;
	to: string | null;
	sortBy: string | null;
	sortOrder: SortDirection | null;
};

export type QueryObjectType = {
	"page[limit]"?: number;
	"page[offset]"?: number;
	"filter[from]"?: string;
	"filter[to]"?: string;
	"filter[search]"?: string;
	sort?: string;
};

export const buildQueryData = (params: QueryParamsType): QueryObjectType => {
	const queryObject: QueryObjectType = {
		"page[limit]": params.pageLimit,
		"page[offset]": params.pageOffset,
	};

	if (params.from) {
		queryObject["filter[from]"] = params.from;
	}
	if (params.to) {
		queryObject["filter[to]"] = params.to;
	}

	if (params.search?.trim()) {
		queryObject["filter[search]"] = params.search;
	}

	if (params.sortBy) {
		queryObject.sort = `${params.sortOrder === SortDirection.ASCENDING ? "" : "-"}${params.sortBy}`;
	}

	return queryObject;
};
