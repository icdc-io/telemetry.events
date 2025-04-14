import { SortDirection } from "@/constants/initialData";

type QueryParamsType = {
	pageLimit: number;
	pageOffset: number;
	search: string;
	from: string;
	to: string;
	sortBy: string | null;
	sortOrder: SortDirection | null;
};

export type QueryObjectType = {
	"page[limit]"?: number;
	"page[offset]"?: number;
	"filter[from]": string;
	"filter[to]": string;
	"filter[search]"?: string;
	sort?: string;
};

export const buildQueryData = (params: QueryParamsType): QueryObjectType => {
	const queryObject: QueryObjectType = {
		"page[limit]": params.pageLimit,
		"page[offset]": params.pageOffset,
		"filter[from]": params.from,
		"filter[to]": params.to,
	};

	if (params.search?.trim()) {
		queryObject["filter[search]"] = params.search;
	}

	if (params.sortBy) {
		queryObject.sort = `${params.sortOrder === SortDirection.ASCENDING ? "" : "-"}${params.sortBy}`;
	}

	return queryObject;
};

// export const buildExportQueryData = (params) => {
//   const query = [];

//   const currentDate = new Date();
//   const pastDate = new Date(currentDate);
//   pastDate.setDate(currentDate.getDate() - 90);

//   const formattedCurrentDate = formatDateToIso(currentDate);
//   const formattedPastDate = formatDateToIso(pastDate);

//   if (params.from) {
//     query.push(`filter[from]=${formatDateToIso(params.from)}`);
//   } else {
//     query.push(`filter[from]=${formattedPastDate}`);
//   }

//   if (params.to) {
//     query.push(`filter[to]=${formatDateToIso(params.to)}`);
//   } else {
//     query.push(`filter[to]=${formattedCurrentDate}`);
//   }

//   return `?${query.join("&")}`;
// };
